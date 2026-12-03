import quartzTiles from '../item_block_img/quartz_tiles_item.webp';
import quartzBricks from '../item_block_img/quartz_bricks_item.webp';
import smoothQuartz from '../item_block_img/smooth_quartz_item.webp';
import quartzBlock from '../item_block_img/quartz_block_item.webp';

import quartzTileSlab from '../item_block_img/quartz_tile_slab_item.webp';
import quartzBrickSlab from '../item_block_img/quartz_brick_slab_item.webp';

import quartzTileStairs from '../item_block_img/quartz_tile_stairs_item.webp';
import quartzBrickStairs from '../item_block_img/quartz_brick_stairs_item.webp';

import quartzTileWall from '../item_block_img/quartz_tile_wall_item.webp';
import quartzBrickWall from '../item_block_img/quartz_brick_wall_item.webp';
import smoothQuartzWall from '../item_block_img/smooth_quartz_wall_item.webp';
import quartzWall from '../item_block_img/quartz_wall_item.webp';

// No module declaration needed; esbuild-loader handles imports.
import { createRecipeCycle } from "./page_util";

const craftingLists = {
    "quartz": [ quartzTiles, quartzBricks ],
    "quartz_wall_ing": [ quartzTiles, quartzBricks, smoothQuartz, quartzBlock ],

    "quartz_slab": [ quartzTileSlab, quartzBrickSlab ],
    "quartz_stairs": [ quartzTileStairs, quartzBrickStairs ],
    "quartz_wall": [ quartzTileWall, quartzBrickWall, smoothQuartzWall, quartzWall ],

    "quartz_block_result": [
        { "src": quartzTileSlab, "count": "2" },
        { "src": quartzBrickSlab, "count": "2" },
        quartzTileStairs,
        quartzBrickStairs,
        quartzTileWall,
        quartzBrickWall,
        quartzWall
    ],
    "quartz_bricks_result": [
        { "src": quartzTileSlab, "count": "2" },
        { "src": quartzBrickSlab, "count": "2" },
        quartzTileStairs,
        quartzBrickStairs,
        quartzTileWall,
        quartzBrickWall
    ]
}

createRecipeCycle(craftingLists);