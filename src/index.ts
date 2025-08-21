import joplin from 'api';
import { ToolbarButtonLocation } from 'api/types';

// Set to true to enable debug logging, false to show only errors
const DEBUG = false;

joplin.plugins.register({
    onStart: async function() {
        // Register plugin command
        await joplin.commands.register({
            name: 'parseTags',
            label: 'Parse Tags from Notes',
            iconName: 'fas fa-tags',
            execute: async () => {
                await parseTags();
            },
        });

        // Add toolbar button
        await joplin.views.toolbarButtons.create(
            'parseTagsButton',
            'parseTags',
            ToolbarButtonLocation.EditorToolbar
        );

        if (DEBUG) console.log('joplin_retag_plugin started!');
    },
});

// Tag cache to prevent duplicates
const tagCache: { [title: string]: string } = {};

// Get existing tag or create new one
async function getOrCreateTag(tagName: string) {
    const lowerName = tagName.toLowerCase();

    if (tagCache[lowerName]) return tagCache[lowerName];

    // Get all tags with pagination
    let page = 1;
    let hasMore = true;
    let allTags = [];

    while (hasMore) {
        const response = await joplin.data.get(['tags'], { fields: ['id', 'title'], page, limit: 100 });
        allTags = allTags.concat(response.items);
        hasMore = response.has_more;
        page++;
    }

    // Find matching tags (case-insensitive)
    let matches = allTags.filter((t: any) => t.title.toLowerCase() === lowerName);
    let tagId: string;

    if (matches.length === 0) {
        try {
            // Create new tag if it doesn't exist
            const newTag = await joplin.data.post(['tags'], null, { title: tagName });
            tagId = newTag.id;
            if (DEBUG) console.log(`Created new tag: "${tagName}"`);
        } catch (error) {
            // Handle "already exists" error (race condition)
            if (error.message.includes('already exists')) {
                const retryTags = await joplin.data.get(['tags'], { fields: ['id', 'title'] });
                matches = retryTags.items.filter((t: any) => t.title.toLowerCase() === lowerName);

                if (matches.length > 0) {
                    tagId = matches[0].id;
                    if (DEBUG) console.log(`Tag "${tagName}" found after creation error`);
                } else {
                    throw error;
                }
            } else {
                throw error;
            }
        }
    } else {
        // Use existing tag
        tagId = matches[0].id;
    }

    // Cache the tag ID for future use
    tagCache[lowerName] = tagId;
    return tagId;
}

// Parse tags from notes content
async function parseTags() {
    try {
        if (DEBUG) console.log('Starting tag processing...');
        let page = 1;
        let hasMore = true;

        // Process notes in batches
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

            // Process each note
            for (const note of notes.items) {
                try {
                    // Look for tags comment in note body
                    const tagRegex = /<!--\s*tags:\s*([^>]+)\s*-->/;
                    const match = note.body.match(tagRegex);

                    if (match) {
                        // Extract and clean tags
                        const tags = match[1].split(',').map(tag => tag.trim());

                        // Process each tag
                        for (const tagName of tags) {
                            try {
                                const tagId = await getOrCreateTag(tagName);

                                // Check if tag is already attached to note
                                const noteTags = await joplin.data.get(['notes', note.id, 'tags']);
                                const isAlreadyAttached = noteTags.items.some((t: any) => t.id === tagId);

                                // Attach tag if not already present
                                if (!isAlreadyAttached) {
                                    await joplin.data.post(['tags', tagId, 'notes'], null, { id: note.id });
                                    if (DEBUG) console.log(`Tag "${tagName}" added to note: ${note.title}`);
                                }
                            } catch (error) {
                                // Always show error messages
                                console.error(`Error adding tag "${tagName}" to note "${note.title}":`, error);
                            }
                        }
                    }
                } catch (error) {
                    // Always show error messages
                    console.error(`Error processing note "${note.title}":`, error);
                }
            }

            page++;
        }

        if (DEBUG) console.log('Tag processing completed!');
    } catch (error) {
        // Always show error messages
        console.error('Error getting note list:', error);
    }
}