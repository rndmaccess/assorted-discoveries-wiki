import normalEgg from '../item_img/egg.png';
import blueEgg from '../item_img/blue_egg.png';
import brownEgg from '../item_img/brown_egg.png';

import glowBerries from '../item_img/glow_berries.png';
import sweetBerries from '../item_img/sweet_berries.png';
import blueberries from '../item_img/blueberries.png';
import cindersnapBerries from '../item_img/cindersnap_berries.png';
import frostbiteBerries from '../item_img/frostbite_berries.png';

// No module declaration needed; esbuild-loader handles imports.
import { createRecipeCycle } from "./page_util";

const craftingLists = {
    "eggs": [ normalEgg, blueEgg, brownEgg ],
    "berries": [ glowBerries, sweetBerries, blueberries, cindersnapBerries, frostbiteBerries ]
}

createRecipeCycle(craftingLists);