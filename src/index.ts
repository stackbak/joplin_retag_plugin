import joplin from 'api';
import { ToolbarButtonLocation } from 'api/types';

joplin.plugins.register({
    onStart: async function() {
        await joplin.commands.register({
            name: 'parseTags',
            label: 'Parse Tags from Notes',
            iconName: 'fas fa-tags',
            execute: async () => {
                await parseTags();
            },
        });

        await joplin.views.toolbarButtons.create(
            'parseTagsButton',
            'parseTags',
            ToolbarButtonLocation.EditorToolbar
        );

        console.log('joplin_retag_plugin started!');
    },
});

const tagCache: { [title: string]: string } = {};

async function getOrCreateTag(tagName: string) {
    const lowerName = tagName.toLowerCase();

    if (tagCache[lowerName]) return tagCache[lowerName];

    let page = 1;
    let hasMore = true;
    let allTags = [];

    while (hasMore) {
        const response = await joplin.data.get(['tags'], { fields: ['id', 'title'], page, limit: 100 });
        allTags = allTags.concat(response.items);
        hasMore = response.has_more;
        page++;
    }

    let matches = allTags.filter((t: any) => t.title.toLowerCase() === lowerName);
    let tagId: string;

    if (matches.length === 0) {
        try {
            const newTag = await joplin.data.post(['tags'], null, { title: tagName });
            tagId = newTag.id;
            console.log(`Создан новый тег: "${tagName}"`);
        } catch (error) {
            if (error.message.includes('already exists')) {
                const retryTags = await joplin.data.get(['tags'], { fields: ['id', 'title'] });
                matches = retryTags.items.filter((t: any) => t.title.toLowerCase() === lowerName);

                if (matches.length > 0) {
                    tagId = matches[0].id;
                    console.log(`Тег "${tagName}" найден после ошибки создания`);
                } else {
                    throw error;
                }
            } else {
                throw error;
            }
        }
    } else {
        tagId = matches[0].id;
    }

    tagCache[lowerName] = tagId;
    return tagId;
}

async function parseTags() {
    try {
        console.log('Начало обработки тегов...');
        let page = 1;
        let hasMore = true;

        while (hasMore) {
            const notes = await joplin.data.get(['notes'], {
                fields: ['id', 'title', 'body'],
                page: page,
                limit: 50
            });

            if (notes.items.length === 0) {
                hasMore = false;
                continue;
            }

            for (const note of notes.items) {
                try {
                    const tagRegex = /<!--\s*tags:\s*([^>]+)\s*-->/;
                    const match = note.body.match(tagRegex);

                    if (match) {
                        const tags = match[1].split(',').map(tag => tag.trim());

                        for (const tagName of tags) {
                            try {
                                const tagId = await getOrCreateTag(tagName);

                                const noteTags = await joplin.data.get(['notes', note.id, 'tags']);
                                const isAlreadyAttached = noteTags.items.some((t: any) => t.id === tagId);

                                if (!isAlreadyAttached) {
                                    await joplin.data.post(['tags', tagId, 'notes'], null, { id: note.id });
                                    console.log(`Тег "${tagName}" добавлен к заметке: ${note.title}`);
                                }
                            } catch (error) {
                                if (!error.message.includes('already exists')) {
                                    console.error(`Ошибка при добавлении тега "${tagName}" к заметке "${note.title}":`, error);
                                }
                            }
                        }
                    }
                } catch (error) {
                    console.error(`Ошибка при обработке заметки "${note.title}":`, error);
                }
            }

            page++;
        }

        console.log('Обработка тегов завершена!');
    } catch (error) {
        console.error('Ошибка при получении списка заметок:', error);
    }
}