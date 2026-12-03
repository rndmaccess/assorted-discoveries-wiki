import normalEgg from '../item_img/egg.png';
import blueEgg from '../item_img/blue_egg.png';
import brownEgg from '../item_img/brown_egg.png';

// No module declaration needed; esbuild-loader handles imports.
import { createRecipeCycle } from "./page_util";

const craftingLists = {
    "egg": [ normalEgg, blueEgg, brownEgg ]
}

createRecipeCycle(craftingLists);