import oakPlanterBox from '../block_img/oak_planter_box.webp';
import paleWolfPlushieStanding from '../block_img/pale_wolf_plushie_standing.webp';
import oakRopeLadder from '../item_img/oak_rope_ladder.png';
import bogBlossom from '../block_img/bog_blossom.webp';
import ocelotPlushieStanding from '../block_img/ocelot_plushie_standing.webp';
import wildGreenOnions from '../block_img/wild_green_onions.webp';
import greenOnionSeeds from '../item_img/green_onion_seeds.png';
import greenOnion from '../item_img/green_onion.png';
import grassSlab from '../block_img/grass_slab_single.webp';
import dirtSlab from '../block_img/dirt_slab.webp';
import dirtPathSlab from '../block_img/dirt_path_slab_single.webp';
import cindersnapBerries from '../item_img/cindersnap_berries.png';
import forestsBounty from '../item_img/forests_bounty.png';
import spruceCone from '../item_img/spruce_cone.png';
import crimsonForageMix from '../item_img/crimson_forage_mix.png';
import cindersnapBerryJuice from '../item_img/cindersnap_berry_juice.png';
import oakWall from '../block_img/oak_wall.webp';
import witchsCradleSoup from '../item_img/witchs_cradle_soup.png';
import witchsCradleBranch from '../item_img/witchs_cradle_branch.png';
import whiteCampfireAnim from '../block_img/white_campfire_anim.webp';
import whiteCampfireStatic from '../block_img/white_campfire_static.webp';
import whiteTorchAnim from '../block_img/white_torch_anim.webp';
import whiteTorchStatic from '../block_img/white_torch_static.webp';
import fourPlushies from '../block_img/4_plushies.webp';
import snapdragon from '../block_img/snapdragon.webp';
import bauxite from '../block_img/bauxite.webp';
import bauxiteBricks from '../block_img/bauxite_bricks.webp';
import whiteLantern from '../block_img/white_lantern_anim.webp';
import bloodKelp from '../item_img/blood_kelp.png';
import driedBloodKelp from '../item_img/dried_blood_kelp.png';
import cattailItem from '../item_img/cattail_item.png';
import smokyQuartz from '../item_img/smoky_quartz.png';
import smokyQuartzBlock from '../block_img/smoky_quartz_block.webp';
import blueberries from '../item_img/blueberries.png';
import blueberryJuice from '../item_img/blueberry_juice.png';
import quartzTiles from '../block_img/quartz_tiles.webp';
import friedEgg from '../item_img/fried_egg.png';
import pudding from '../item_img/pudding.png';
import purpleMushroom from '../block_img/purple_mushroom.webp';
import noodleSoup from '../item_img/noodle_soup.png';
import hoglinStew from '../item_img/hoglin_stew.png';

let miniSearch = new MiniSearch({
    fields: ['title', 'keywords'],
    storeFields: ['title', 'keywords', 'description', 'link', 'img', 'srcset'],
});

const documents = [
    {
        id: 1,
        title: 'bog blossom',
        keywords: 'flower swamp plant configure',
        description: 'An illuminated swamp flower with majestic yellow particles. ' +
            'Learn how to find, grow, use, and multiply the Bog Blossom.',
        link: './bog_blossom.html',
        img: bogBlossom,
    },
    {
        id: 2,
        title: 'planter boxes',
        keywords: 'growing overworld nether crops oak spruce birch jungle acacia dark mangrove cherry pale bamboo crimson warped',
        description: 'A planter box that dynamically expands to fit your farm. Grow any Overworld or Nether crop with ease. ' +
            'Learn how to craft and use it.',
        link: './planter_boxes.html',
        img: oakPlanterBox,
    },
    {
        id: 3,
        title: 'rope ladders',
        keywords: '',
        description: 'Attach these hanging ladders to any solid block, then extend them downward up to 16 blocks!',
        link: './rope_ladders.html',
        img: oakRopeLadder,
    },
    {
        id: 4,
        title: 'wolf plushies',
        keywords: 'dog',
        description: 'Bring Minecraft\'s wolf variants to life with these poseable DIY plushies ' +
            'that sit and stand! Learn how to craft and display your soft decorations.',
        link: './wolf_plushies.html',
        img: paleWolfPlushieStanding,
    },
    {
        id: 5,
        title: 'cat plushies',
        keywords: '',
        description: 'Bring home your favorite feline! Discover how to craft cat and ocelot plushies ' +
            'that sit or stand. Check out all 11+ cat variants.',
        link: './cat_plushies.html',
        img: ocelotPlushieStanding,
    },
    {
        id: 6,
        title: 'wild green onions',
        keywords: 'plant seeds',
        description: 'Forage the wilderness for wild green onions! Discover where to find this useful plant, ' +
            'how to harvest its seeds, and start your own farm.',
        link: './wild_green_onions.html',
        img: wildGreenOnions,
    },
    {
        id: 7,
        title: 'green onion seeds',
        keywords: 'plant',
        description: 'Grow your own custom crops! Discover how to plant green onion seeds, accelerate growth, ' +
            'and harvest fresh green onions for cooking.',
        link: './green_onion_seeds.html',
        img: greenOnionSeeds,
    },
    {
        id: 8,
        title: 'green onion',
        keywords: 'plant seeds food',
        description: 'Cook up something delicious with green onions! Discover hunger values, ' +
            'saturation levels, and crafting recipes, including green onion crates, for this versatile food item.',
        link: './green_onion.html',
        img: greenOnion,
    },
    {
        id: 9,
        title: 'organic slabs',
        keywords: 'grass podzol mycelium slab',
        description: 'Upgrade your landscapes with grass, podzol, and mycelium slabs! Discover how to craft ' +
            'these building blocks and view all unique block behaviors.',
        link: './organic_slabs.html',
        img: grassSlab,
    },
    {
        id: 10,
        title: 'dirt slabs',
        keywords: 'coarse rooted',
        description: 'Perfect your natural builds with dirt, coarse dirt, and rooted dirt slabs! ' +
            'Discover how to craft these building blocks and view all block properties.',
        link: './dirt_slabs.html',
        img: dirtSlab,
    },
    {
        id: 11,
        title: 'dirt path slab',
        keywords: 'grass mycelium coarse rooted podzol',
        description: 'Carve out beautiful trails! Right-click grass and dirt slabs with any shovel to transform them ' +
            'into path slabs. View full block properties here.',
        link: './dirt_path_slab.html',
        img: dirtPathSlab,
    },
    {
        id: 12,
        title: 'nether berries',
        keywords: 'cindersnap frostbite berry bush',
        description: 'Forage the Nether for frostbite and cindersnap berries! ' +
            'Learn where to find these bushes in warped and crimson forests, harvest them, and use them.',
        link: './nether_berries.html',
        img: cindersnapBerries,
    },
    {
        id: 13,
        title: 'spruce cone',
        keywords: 'cones forest\'s bounty',
        description: 'Forage for spruce cones and create the forest\'s bounty! ' +
            'Learn how to collect this food item from spruce trees and check out all recipes.',
        link: './spruce_cone.html',
        img: spruceCone,
    },
    {
        id: 14,
        title: 'forest\'s bounty',
        keywords: 'spruce cone cones',
        description: 'Feast on forest\'s bounty! Learn how to combine spruce cones and other raw ' +
            'ingredients to craft this food item. View all food properties.',
        link: './forests_bounty.html',
        img: forestsBounty,
    },
    {
        id: 15,
        title: 'nether forage mixes',
        keywords: 'crimson warped berry cindersnap berries frostbite',
        description: 'Master Nether cooking! Discover how to craft crimson and warped forage mixes using ' +
            'frostbite and cindersnap berries to unlock Fire Resistance. View all late-game food properties.',
        link: './nether_forage_mixes.html',
        img: crimsonForageMix,
    },
    {
        id: 16,
        title: 'nether berry juices',
        keywords: 'crimson warped cindersnap frostbite berries',
        description: 'Quench your thirst and gain Fire Resistance! Learn how to craft frostbite and cindersnap ' +
            'berry juices. View full food properties and crafting guides.',
        link: './nether_berry_juices.html',
        img: cindersnapBerryJuice,
    },
    {
        id: 17,
        title: 'wooden walls',
        keywords: 'oak spruce birch jungle acacia dark mangrove cherry pale bamboo crimson warped',
        description: 'Transform your world and add depth to your structures! Learn how to craft and strip ' +
            'wooden walls in every wood type, and view full block properties.',
        link: './wooden_walls.html',
        img: oakWall,
    },
    {
        id: 18,
        title: 'witch\'s cradle branch',
        keywords: '',
        description: 'Conquer the dark and master the swamp! Learn how to harvest the witch\'s cradle bush ' +
            'and craft its soup. View full recipes and mechanics.',
        link: './witchs_cradle_branch.html',
        img: witchsCradleBranch,
    },
    {
        id: 19,
        title: 'witch\'s cradle soup',
        keywords: 'branch',
        description: 'Conquer the dark and master the swamp! Learn how to craft witch\'s cradle soup and gain ' +
            'night vision. View full food properties and saturation stats.',
        link: './witchs_cradle_soup.html',
        img: witchsCradleSoup,
    },
    {
        id: 20,
        title: 'dyed campfires',
        keywords: 'white light gray black brown red orange yellow lime green cyan blue purple magenta pink',
        description: 'Illuminate your camps and color your world! Learn how to craft dyed campfires in all ' +
            'sixteen colors. View full block variations and smoke signal guides.',
        link: './dyed_campfires.html',
        img: whiteCampfireAnim,
        srcset: whiteCampfireStatic
    },
    {
        id: 21,
        title: 'dyed torches',
        keywords: 'white light gray black brown red orange yellow lime green cyan blue purple magenta pink',
        description: 'Illuminate your builds and color your world! Learn how to craft dyed torches in all ' +
            'sixteen colors. View full block properties and light level stats.',
        link: './dyed_torches.html',
        img: whiteTorchAnim,
        srcset: whiteTorchStatic
    },
    {
        id: 22,
        title: 'ender plants',
        keywords: 'snapdragon short ender grass',
        description: 'Discover new flora in the End! Learn how to find short ender grass and snapdragons on ' +
            'outer end islands, cultivate them using bone meal, and decorate your builds.',
        link: './ender_plants.html',
        img: snapdragon,
    },
    {
        id: 23,
        title: 'bauxite',
        keywords: '',
        description: 'Discover bauxite, a sedimentary block generating in badlands biomes. ' +
            'Learn how to craft bauxite blocks, stairs, slabs, and walls.',
        link: './bauxite.html',
        img: bauxite,
    },
    {
        id: 24,
        title: 'bauxite bricks',
        keywords: 'mossy cracked',
        description: 'Discover bauxite bricks and all its variants, a sedimentary block crafted from bauxite. ' +
            'Learn how to craft bauxite brick stairs, slabs, walls, and cracked bauxite bricks.',
        link: './bauxite_bricks.html',
        img: bauxiteBricks,
    },
    {
        id: 25,
        title: 'dyed lanterns',
        keywords: 'white light gray black brown red orange yellow lime green cyan blue purple magenta pink',
        description: 'Illuminate your builds and color your world! Learn how to craft dyed lanterns in all ' +
            'sixteen colors. View full block properties and light level stats.',
        link: './dyed_lanterns.html',
        img: whiteLantern,
    },
    {
        id: 26,
        title: 'blood kelp',
        keywords: 'seed cluster',
        description: 'Illuminate your builds with the blood kelp plant! Learn how to craft blood kelp lanterns, crates, ' +
            'and seed cluster bags. View full block properties and light level stats.',
        link: './blood_kelp.html',
        img: bloodKelp,
    },
    {
        id: 27,
        title: 'dried blood kelp',
        keywords: 'block',
        description: 'Discover dried blood kelp and its food properties. As well as ' +
            'dried blood kelp blocks for decoration and storage!',
        link: './dried_blood_kelp.html',
        img: driedBloodKelp,
    },
    {
        id: 28,
        title: 'hostile plushies',
        keywords: 'hoglin zoglin vex creeper phantom guardian skeleton cave spider zombie',
        description: 'Decorate your world and collect every hostile mob plushie! Learn how to craft these ' +
            'unique collectables. View full block properties and common mechanics.',
        link: './hostile_plushies.html',
        img: fourPlushies,
    },
    {
        id: 29,
        title: 'neutral plushies',
        keywords: 'enderman',
        description: 'Decorate your world and collect every neutral mob plushie! Learn how to craft these ' +
            'unique collectables. View full block properties and common mechanics.',
        link: './neutral_plushies.html',
        img: fourPlushies,
    },
    {
        id: 30,
        title: 'passive plushies',
        keywords: 'allay cat cow red brown mooshroom sheep shivering strider glow squid',
        description: 'Decorate your world and collect every passive mob plushie! Learn how to craft these ' +
            'unique collectables. View full block properties and common mechanics.',
        link: './passive_plushies.html',
        img: fourPlushies,
    },
    {
        id: 31,
        title: 'cattail',
        keywords: '',
        description: 'Discover cattails and their properties. Learn how to pot them as well!',
        link: './cattail.html',
        img: cattailItem,
    },
    {
        id: 32,
        title: 'nether smoky quartz',
        keywords: 'ore',
        description: 'Discover nether smoky quartz, a mineral mined from an ore generating in nether biomes. ' +
            'Learn how to obtain it and its various properties!',
        link: './smoky_quartz.html',
        img: smokyQuartz,
    },
    {
        id: 33,
        title: 'smoky quartz blocks',
        keywords: 'nether brick smooth pillar tiles chiseled block of',
        description: 'Discover smoky quartz blocks. ' +
            'Learn how to craft a Block of smoky quartz, along with its brick, pillar, tile, chiseled, smooth forms, plus all variants.',
        link: './smoky_quartz_blocks.html',
        img: smokyQuartzBlock,
    },
    {
        id: 34,
        title: 'blueberries',
        keywords: 'bush',
        description: 'Forage the overworld for blueberries! Learn where to find ' +
            'these bushes in forests, how to harvest them, and use them.',
        link: './blueberries.html',
        img: blueberries,
    },
    {
        id: 35,
        title: 'berry juices',
        keywords: 'sweet blueberries',
        description: 'Quench your thirst! Learn how to craft blueberry and sweet berry juices. ' +
            'View full food properties and crafting guides.',
        link: './berry_juices.html',
        img: blueberryJuice,
    },
    {
        id: 36,
        title: 'quartz blocks',
        keywords: 'nether brick smooth pillar tiles chiseled block of',
        description: 'Discover quartz blocks! Learn how to craft quartz tiles, plus all variants and ' +
            'new variants for the quartz bricks, smooth quartz, and blocks of quartz.',
        link: './quartz_blocks.html',
        img: quartzTiles,
    },
    {
        id: 37,
        title: 'fried egg',
        keywords: '',
        description: 'Discover a new use for Minecraft\'s eggs! Learn how to cook eggs into fried eggs.',
        link: './fried_egg.html',
        img: friedEgg,
    },
    {
        id: 38,
        title: 'puddings',
        keywords: 'berry',
        description: 'Discover the recipes for pudding and berry pudding, ' +
            'plus view their hunger and saturation stats.',
        link: './puddings.html',
        img: pudding,
    },
    {
        id: 39,
        title: 'purple mushroom',
        keywords: 'block crate potted',
        description: 'Discover a new bouncy mushroom! Learn where to find big and little ' +
            'purple mushrooms, how to craft them into crates, and how to grow more.',
        link: './purple_mushroom.html',
        img: purpleMushroom,
    },
    {
        id: 40,
        title: 'noodle soup',
        keywords: 'block crate potted',
        description: 'Discover a new dish! Learn how to craft noodle soup and view their hunger and saturation stats.',
        link: './noodle_soup.html',
        img: noodleSoup,
    },
    {
        id: 41,
        title: 'hoglin stew',
        keywords: '',
        description: 'Discover a new dish! Learn how to craft hoglin stew and view their hunger and saturation stats.',
        link: './hoglin_stew.html',
        img: hoglinStew,
    },
];

miniSearch.addAll(documents);

export const getSearchResults = (query) => {
    const searchOptions = {
        prefix: true, // partial word matching
        combineWith: 'AND',
        boost: {
            title: 3, // Give the title priority
            keywords: 1
        },
        fuzzy: 0.2    // allow minor misspellings
    };
    return miniSearch.search(query, searchOptions);
}

export const renderResults = (results) => {
    const searchList = document.getElementById('search-results');

    if (!searchList) {
        console.error('Search results not found');
        return;
    }

    if (Array.isArray(results) && results.length === 0) {
        searchList.innerHTML = "No results found.";
        return;
    }

    if (results.length === 1) {
        window.location.href = results[0].link;
        return;
    }

    searchList.innerHTML = "";

    const htmlString = results.map((result) => {
        // Safety check: Skip if there's no valid result or title
        if (!result || result.title === undefined) {
            return "";
        }

        const { title, description, link, img, srcset } = result;

        // Check for animated versions with a reduced-motion fallback
        if (srcset !== undefined) {
            return `<li class="search-result">
                <div>
                    <a class="result-title" href="${link}">${title}</a>
                    <p>${description}</p>
                </div>
                <picture>
                    <!-- If the user wants reduced motion, show the static fallback -->
                    <source class="result-img" srcset="${srcset}" media="(prefers-reduced-motion: reduce)">
                    <!-- Otherwise, serve the beautiful animated version -->
                    <img class="result-img" src="${img}" alt="${title}">
                </picture>
            </li>`;
        }

        // Fallback for standard static results
        return `<li class="search-result">
            <div>
                <a class="result-title" href="${link}">${title}</a>
                <p>${description}</p>
            </div>
            <img class="result-img" src="${img}" alt="${title}">
        </li>`;
    }).join('\n'); // Consolidates the array elements into a single string

    searchList.insertAdjacentHTML('beforeend', htmlString);
}

export function isValidQuery(query) {
    const searchList = document.getElementById('search-results');
    const test = query && query.trim().length >= 3;

    if (!test) {
        searchList.innerHTML = "Please type at least 3 characters.";
    }
    return test;
}