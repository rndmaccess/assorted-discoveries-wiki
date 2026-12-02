import smokyQuartzBlock from '../item_block_img/smoky_quartz_block_item.webp';
import smokyQuartzBricks from '../item_block_img/smoky_quartz_bricks_item.webp';
import smokyQuartzTiles from '../item_block_img/smoky_quartz_tiles_item.webp';
import smoothSmokyQuartz from '../item_block_img/smooth_smoky_quartz_item.webp';
import chiseledSmokyQuartz from '../item_block_img/chiseled_smoky_quartz_block_item.webp'
import smokyQuartzPillar from '../item_block_img/smoky_quartz_pillar_item.webp';

import smokyQuartzSlab from '../item_block_img/smoky_quartz_slab_item.webp';
import smokyQuartzBrickSlab from '../item_block_img/smoky_quartz_brick_slab_item.webp';
import smoothSmokyQuartzSlab from '../item_block_img/smooth_smoky_quartz_slab_item.webp';
import smokyQuartzTileSlab from '../item_block_img/smoky_quartz_tile_slab_item.webp';

import smokyQuartzStairs from '../item_block_img/smoky_quartz_stairs_item.webp';
import smokyQuartzBrickStairs from '../item_block_img/smoky_quartz_brick_stairs_item.webp';
import smoothSmokyQuartzStairs from '../item_block_img/smooth_smoky_quartz_stairs_item.webp';
import smokyQuartzTileStairs from '../item_block_img/smoky_quartz_tile_stairs_item.webp';

import smokyQuartzWall from '../item_block_img/smoky_quartz_wall_item.webp';
import smokyQuartzBrickWall from '../item_block_img/smoky_quartz_brick_wall_item.webp';
import smoothSmokyQuartzWall from '../item_block_img/smooth_smoky_quartz_wall_item.webp';
import smokyQuartzTileWall from '../item_block_img/smoky_quartz_tile_wall_item.webp';

// No module declaration needed; esbuild-loader handles imports.
import { createRecipeCycle } from "./page_util";

const craftingLists = {
    "smoky_quartz_block": [ smokyQuartzBlock, smokyQuartzBricks, smoothSmokyQuartz, smokyQuartzTiles ],
    "smoky_quartz_slab": [ smokyQuartzSlab, smokyQuartzBrickSlab, smoothSmokyQuartzSlab, smokyQuartzTileSlab ],
    "smoky_quartz_stairs": [ smokyQuartzStairs, smokyQuartzBrickStairs, smoothSmokyQuartzStairs, smokyQuartzTileStairs ],
    "smoky_quartz_wall": [ smokyQuartzWall, smokyQuartzBrickWall, smoothSmokyQuartzWall, smokyQuartzTileWall ],
    "smoky_quartz_block_result": [ smokyQuartzBricks, smokyQuartzTiles, chiseledSmokyQuartz, smokyQuartzPillar ],
    "smoky_quartz_block_variant_result": [
        { "src": smokyQuartzBrickSlab, "count": "2" },
        { "src": smokyQuartzSlab, "count": "2" },
        { "src": smokyQuartzTileSlab, "count": "2" },
        smokyQuartzBrickStairs,
        smokyQuartzStairs,
        smokyQuartzTileStairs,
        smokyQuartzBrickWall,
        smokyQuartzWall,
        smokyQuartzTileWall
    ],
    "smoky_quartz_bricks_result": [
        { "src": smokyQuartzBrickSlab, "count": "2" },
        { "src": smokyQuartzTileSlab, "count": "2" },
        smokyQuartzBrickStairs,
        smokyQuartzTileStairs,
        smokyQuartzBrickWall,
        smokyQuartzTileWall
    ],
    "smooth_smoky_quartz_result": [
        { "src": smoothSmokyQuartzSlab, "count": "2" },
        smoothSmokyQuartzStairs,
        smoothSmokyQuartzWall
    ],
    "smoky_quartz_tiles_result": [
        { "src": smokyQuartzTileSlab, "count": "2" },
        smokyQuartzTileStairs,
        smokyQuartzTileWall
    ]
}

createRecipeCycle(craftingLists);