(() => {

    'use strict';

    const biomes = [

        {

            "name": "Şivrűa",

            "slug": "sivrua",

            "type": "Džungle",

            "color": "#65d6ac",

            "desc": "Hluboká džungle, husté koruny a nekonečná síť života.",

            "img": "sivrua.webp",

            "tribes": [

                {

                    "name": "Eshavë",

                    "slug": "eshave"

                },

                {

                    "name": "Noruai",

                    "slug": "noruai"

                },

                {

                    "name": "Tëlyra",

                    "slug": "telyra"

                }

            ]

        },

        {

            "name": "Aqçuarïn",

            "slug": "aquarin",

            "type": "Oceán",

            "color": "#6cdce6",

            "desc": "Oceánský biom, v němž je voda domovem i cestou.",

            "img": "aquarin.webp",

            "tribes": [

                {

                    "name": "Meïlë",

                    "slug": "meile"

                },

                {

                    "name": "Oqîrra",

                    "slug": "oqirra"

                },

                {

                    "name": "Uraqo",

                    "slug": "uraqo"

                }

            ]

        },

        {

            "name": "Shaqaar",

            "slug": "shaqaar",

            "type": "Poušť",

            "color": "#f6bb80",

            "desc": "Suché a sluncem prohřáté pláně i pásy dun.",

            "img": "shaqaar.webp",

            "tribes": [

                {

                    "name": "Aşurë",

                    "slug": "asure"

                },

                {

                    "name": "Khevai",

                    "slug": "khevai"

                },

                {

                    "name": "Atąro",

                    "slug": "ataro"

                }

            ]

        },

        {

            "name": "Luravai",

            "slug": "luravai",

            "type": "Létající ostrovy",

            "color": "#c8b5f2",

            "desc": "Ostrovy roztroušené vysoko nad zemí.",

            "img": "luravai.webp",

            "tribes": [

                {

                    "name": "Påmyrė",

                    "slug": "pamyre"

                },

                {

                    "name": "Alqëri",

                    "slug": "alqeri"

                },

                {

                    "name": "Awyarai",

                    "slug": "awyarai"

                }

            ]

        },

        {

            "name": "Muruven",

            "slug": "muruven",

            "type": "Mokřady",

            "color": "#83c8a9",

            "desc": "Zatopené lesy, tůně, bažiny a mělká voda.",

            "img": "muruven.webp",

            "tribes": [

                {

                    "name": "Evrashi",

                    "slug": "evrashi"

                },

                {

                    "name": "Talumo",

                    "slug": "talumo"

                },

                {

                    "name": "Nqavë",

                    "slug": "nqave"

                }

            ]

        },

        {

            "name": "Vhalmir",

            "slug": "vhalmir",

            "type": "Led",

            "color": "#b6e5f6",

            "desc": "Mrazivé krajiny a ledové plochy.",

            "img": "vhalmir.webp",

            "tribes": [

                {

                    "name": "Qirnau",

                    "slug": "qirnau"

                },

                {

                    "name": "Sëlyon",

                    "slug": "selyon"

                },

                {

                    "name": "Avrûq",

                    "slug": "avruq"

                }

            ]

        },

        {

            "name": "Møthaña",

            "slug": "mothana",

            "type": "Hory",

            "color": "#b5c1d1",

            "desc": "Horský biom vystavený výškám a prudkým změnám počasí.",

            "img": "mothana.webp",

            "tribes": [

                {

                    "name": "Ravësh",

                    "slug": "ravesh"

                },

                {

                    "name": "Onqari",

                    "slug": "onqari"

                },

                {

                    "name": "Tëlqû",

                    "slug": "telqu"

                }

            ]

        },

        {

            "name": "Velrahn",

            "slug": "velrahn",

            "type": "Jeskyně",

            "color": "#bc9ae6",

            "desc": "Jeskynní soustavy a rozlehlé podzemní prostory.",

            "img": "velrahn.webp",

            "tribes": [

                {

                    "name": "Umorë",

                    "slug": "umore"

                },

                {

                    "name": "Qeïsha",

                    "slug": "qeisha"

                },

                {

                    "name": "Varnu",

                    "slug": "varnu"

                }

            ]

        },

        {

            "name": "Ishvara",

            "slug": "ishvara",

            "type": "Tropické ostrovy",

            "color": "#81e3c6",

            "desc": "Teplé ostrovní krajiny obklopené vodou.",

            "img": "ishvara.webp",

            "tribes": [

                {

                    "name": "Lomai",

                    "slug": "lomai"

                },

                {

                    "name": "Eshqë",

                    "slug": "eshqe"

                },

                {

                    "name": "Pavûra",

                    "slug": "pavura"

                }

            ]

        },

        {

            "name": "Dravari",

            "slug": "dravari",

            "type": "Planiny",

            "color": "#f2ce7d",

            "desc": "Otevřené travnaté pláně a obzor bez konce.",

            "img": "dravari.webp",

            "tribes": [

                {

                    "name": "Sëranu",

                    "slug": "seranu"

                },

                {

                    "name": "Wertuû",

                    "slug": "wertuu"

                },

                {

                    "name": "Pawmia",

                    "slug": "pawmia"

                }

            ]

        },

        {

            "name": "Tzhorin",

            "slug": "tzhorin",

            "type": "Vulkanismus",

            "color": "#f18d76",

            "desc": "Vulkanické útvary, krátery a rozžhavená krajina.",

            "img": "tzhorin.webp",

            "tribes": [

                {

                    "name": "Haoru",

                    "slug": "haoru"

                },

                {

                    "name": "Ishnëq",

                    "slug": "ishneq"

                },

                {

                    "name": "Kavûri",

                    "slug": "kavuri"

                }

            ]

        },

        {

            "name": "Veyran",

            "slug": "veyran",

            "type": "Větrné stepi",

            "color": "#b2d9ec",

            "desc": "Otevřená step, kterou neustále tvaruje vítr.",

            "img": "veyran.webp",

            "tribes": [

                {

                    "name": "Savaï",

                    "slug": "savai"

                },

                {

                    "name": "Përona",

                    "slug": "perona"

                },

                {

                    "name": "Yarqel",

                    "slug": "yarqel"

                }

            ]

        }
    ];

    const questions = [
        ["sivrua", "aquarin", "shaqaar", "luravai"],
        ["muruven", "vhalmir", "mothana", "velrahn"],
        ["ishvara", "dravari", "tzhorin", "veyran"],
        ["sivrua", "aquarin", "luravai", "mothana"],
        ["shaqaar", "vhalmir", "velrahn", "tzhorin"],
        ["muruven", "ishvara", "dravari", "veyran"]
    ];

    const bySlug = Object.fromEntries(biomes.map(b => [b.slug, b]));

    function calculate(choices) {

        if (!Array.isArray(choices) || choices.length !== questions.length || choices.some((v, i) => !questions[i].includes(v))) throw new Error('Neplatné odpovědi.');

        const counts = new Map();

        choices.forEach(v => counts.set(v, (counts.get(v) || 0) + 1));

        const winner = [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a) || choices.indexOf(a) - choices.indexOf(b))[0];

        const biome = bySlug[winner];

        const seed = choices.reduce((sum, v, i) => sum + (biomes.findIndex(b => b.slug === v) + 1) * (i + 3), 0);

        return {
            biome,
            tribe: biome.tribes[seed % 3]
        };

    }

    async function loadProfile(client, user) {

        const $ = id => document.getElementById(id);

        try {

            const { data, error } = await client.from('ayru_results').select('biome,tribe').eq('user_id', user.id).maybeSingle();

            if (error) throw error;

            if (!data) return;

            const biome = bySlug[data.biome], tribe = biome?.tribes.find(t => t.slug === data.tribe);

            if (!tribe) throw new Error('Neznámý kmen');

            $('ayru-empty').hidden = true;

            $('ayru-saved').hidden = false;

            $('ayru-tribe').textContent = tribe.name;

            $('ayru-biome').textContent = biome.name + ' · ' + biome.type;

            $('ayru-tribe-link').href = tribe.slug + '.html';

            $('ayru-biome-link').href = biome.slug + '.html';

            $('ayru-art').src = biome.img;

            $('ayru-art').alt = 'Krajina biomu ' + biome.name;

            $('ayru-panel').style.setProperty('--ayru-accent', biome.color);

            $('ayru-panel').classList.add('has-ayru');

        } catch (err) {

            $('ayru-load-error').hidden = false;

            $('ayru-empty').hidden = true;

        }

    }

    window.antAyru = {
        calculate,
        loadProfile
    };
})();
