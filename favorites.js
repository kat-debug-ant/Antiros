/* Antirōs – oblíbené položky. */
(() => {
    "use strict";
    const CATALOG = [
        {
            "key": "biome:sivrua",
            "category": "Biomy",
            "title": "Şivrűa",
            "page": "sivrua.html",
            "url": "sivrua.html"
        },
        {
            "key": "tribe:eshave",
            "category": "Kmeny",
            "title": "Eshavë",
            "page": "eshave.html",
            "url": "eshave.html"
        },
        {
            "key": "tribe:noruai",
            "category": "Kmeny",
            "title": "Noruai",
            "page": "noruai.html",
            "url": "noruai.html"
        },
        {
            "key": "tribe:telyra",
            "category": "Kmeny",
            "title": "Tëlyra",
            "page": "telyra.html",
            "url": "telyra.html"
        },
        {
            "key": "biome:aquarin",
            "category": "Biomy",
            "title": "Aqçuarïn",
            "page": "aquarin.html",
            "url": "aquarin.html"
        },
        {
            "key": "tribe:meile",
            "category": "Kmeny",
            "title": "Meïlë",
            "page": "meile.html",
            "url": "meile.html"
        },
        {
            "key": "tribe:oqirra",
            "category": "Kmeny",
            "title": "Oqîrra",
            "page": "oqirra.html",
            "url": "oqirra.html"
        },
        {
            "key": "tribe:uraqo",
            "category": "Kmeny",
            "title": "Uraqo",
            "page": "uraqo.html",
            "url": "uraqo.html"
        },
        {
            "key": "biome:shaqaar",
            "category": "Biomy",
            "title": "Shaqaar",
            "page": "shaqaar.html",
            "url": "shaqaar.html"
        },
        {
            "key": "tribe:asure",
            "category": "Kmeny",
            "title": "Aşurë",
            "page": "asure.html",
            "url": "asure.html"
        },
        {
            "key": "tribe:khevai",
            "category": "Kmeny",
            "title": "Khevai",
            "page": "khevai.html",
            "url": "khevai.html"
        },
        {
            "key": "tribe:ataro",
            "category": "Kmeny",
            "title": "Atąro",
            "page": "ataro.html",
            "url": "ataro.html"
        },
        {
            "key": "biome:luravai",
            "category": "Biomy",
            "title": "Luravai",
            "page": "luravai.html",
            "url": "luravai.html"
        },
        {
            "key": "tribe:pamyre",
            "category": "Kmeny",
            "title": "Påmyrė",
            "page": "pamyre.html",
            "url": "pamyre.html"
        },
        {
            "key": "tribe:alqeri",
            "category": "Kmeny",
            "title": "Alqëri",
            "page": "alqeri.html",
            "url": "alqeri.html"
        },
        {
            "key": "tribe:awyarai",
            "category": "Kmeny",
            "title": "Awyarai",
            "page": "awyarai.html",
            "url": "awyarai.html"
        },
        {
            "key": "biome:muruven",
            "category": "Biomy",
            "title": "Muruven",
            "page": "muruven.html",
            "url": "muruven.html"
        },
        {
            "key": "tribe:evrashi",
            "category": "Kmeny",
            "title": "Evrashi",
            "page": "evrashi.html",
            "url": "evrashi.html"
        },
        {
            "key": "tribe:talumo",
            "category": "Kmeny",
            "title": "Talumo",
            "page": "talumo.html",
            "url": "talumo.html"
        },
        {
            "key": "tribe:nqave",
            "category": "Kmeny",
            "title": "Nqavë",
            "page": "nqave.html",
            "url": "nqave.html"
        },
        {
            "key": "biome:vhalmir",
            "category": "Biomy",
            "title": "Vhalmir",
            "page": "vhalmir.html",
            "url": "vhalmir.html"
        },
        {
            "key": "tribe:qirnau",
            "category": "Kmeny",
            "title": "Qirnau",
            "page": "qirnau.html",
            "url": "qirnau.html"
        },
        {
            "key": "tribe:selyon",
            "category": "Kmeny",
            "title": "Sëlyon",
            "page": "selyon.html",
            "url": "selyon.html"
        },
        {
            "key": "tribe:avruq",
            "category": "Kmeny",
            "title": "Avrûq",
            "page": "avruq.html",
            "url": "avruq.html"
        },
        {
            "key": "biome:mothana",
            "category": "Biomy",
            "title": "Møthaña",
            "page": "mothana.html",
            "url": "mothana.html"
        },
        {
            "key": "tribe:ravesh",
            "category": "Kmeny",
            "title": "Ravësh",
            "page": "ravesh.html",
            "url": "ravesh.html"
        },
        {
            "key": "tribe:onqari",
            "category": "Kmeny",
            "title": "Onqari",
            "page": "onqari.html",
            "url": "onqari.html"
        },
        {
            "key": "tribe:telqu",
            "category": "Kmeny",
            "title": "Tëlqû",
            "page": "telqu.html",
            "url": "telqu.html"
        },
        {
            "key": "biome:velrahn",
            "category": "Biomy",
            "title": "Velrahn",
            "page": "velrahn.html",
            "url": "velrahn.html"
        },
        {
            "key": "tribe:umore",
            "category": "Kmeny",
            "title": "Umorë",
            "page": "umore.html",
            "url": "umore.html"
        },
        {
            "key": "tribe:qeisha",
            "category": "Kmeny",
            "title": "Qeïsha",
            "page": "qeisha.html",
            "url": "qeisha.html"
        },
        {
            "key": "tribe:varnu",
            "category": "Kmeny",
            "title": "Varnu",
            "page": "varnu.html",
            "url": "varnu.html"
        },
        {
            "key": "biome:ishvara",
            "category": "Biomy",
            "title": "Ishvara",
            "page": "ishvara.html",
            "url": "ishvara.html"
        },
        {
            "key": "tribe:lomai",
            "category": "Kmeny",
            "title": "Lomai",
            "page": "lomai.html",
            "url": "lomai.html"
        },
        {
            "key": "tribe:eshqe",
            "category": "Kmeny",
            "title": "Eshqë",
            "page": "eshqe.html",
            "url": "eshqe.html"
        },
        {
            "key": "tribe:pavura",
            "category": "Kmeny",
            "title": "Pavûra",
            "page": "pavura.html",
            "url": "pavura.html"
        },
        {
            "key": "biome:dravari",
            "category": "Biomy",
            "title": "Dravari",
            "page": "dravari.html",
            "url": "dravari.html"
        },
        {
            "key": "tribe:seranu",
            "category": "Kmeny",
            "title": "Sëranu",
            "page": "seranu.html",
            "url": "seranu.html"
        },
        {
            "key": "tribe:wertuu",
            "category": "Kmeny",
            "title": "Wertuû",
            "page": "wertuu.html",
            "url": "wertuu.html"
        },
        {
            "key": "tribe:pawmia",
            "category": "Kmeny",
            "title": "Pawmia",
            "page": "pawmia.html",
            "url": "pawmia.html"
        },
        {
            "key": "biome:tzhorin",
            "category": "Biomy",
            "title": "Tzhorin",
            "page": "tzhorin.html",
            "url": "tzhorin.html"
        },
        {
            "key": "tribe:haoru",
            "category": "Kmeny",
            "title": "Haoru",
            "page": "haoru.html",
            "url": "haoru.html"
        },
        {
            "key": "tribe:ishneq",
            "category": "Kmeny",
            "title": "Ishnëq",
            "page": "ishneq.html",
            "url": "ishneq.html"
        },
        {
            "key": "tribe:kavuri",
            "category": "Kmeny",
            "title": "Kavûri",
            "page": "kavuri.html",
            "url": "kavuri.html"
        },
        {
            "key": "biome:veyran",
            "category": "Biomy",
            "title": "Veyran",
            "page": "veyran.html",
            "url": "veyran.html"
        },
        {
            "key": "tribe:savai",
            "category": "Kmeny",
            "title": "Savaï",
            "page": "savai.html",
            "url": "savai.html"
        },
        {
            "key": "tribe:perona",
            "category": "Kmeny",
            "title": "Përona",
            "page": "perona.html",
            "url": "perona.html"
        },
        {
            "key": "tribe:yarqel",
            "category": "Kmeny",
            "title": "Yarqel",
            "page": "yarqel.html",
            "url": "yarqel.html"
        },
        {
            "key": "word:antiros",
            "category": "Nyvarë",
            "title": "Antirōs",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-antiros",
            "anchor": "fav-word-antiros",
            "meaning": "Název planety"
        },
        {
            "key": "word:ayru",
            "category": "Nyvarë",
            "title": "Ayru",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-ayru",
            "anchor": "fav-word-ayru",
            "meaning": "Původní obyvatelé Antirōsu"
        },
        {
            "key": "word:kaeli",
            "category": "Nyvarë",
            "title": "Kaeli",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-kaeli",
            "anchor": "fav-word-kaeli",
            "meaning": "Živá spojovací struktura na konci ocasu Ayru"
        },
        {
            "key": "word:nyvare",
            "category": "Nyvarë",
            "title": "Nyvarë",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-nyvare",
            "anchor": "fav-word-nyvare",
            "meaning": "Jazyk Ayru"
        },
        {
            "key": "word:piluin",
            "category": "Nyvarë",
            "title": "Piluin",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-piluin",
            "anchor": "fav-word-piluin",
            "meaning": "Posvátný modrozelený tvor se dvěma tykadly"
        },
        {
            "key": "word:kyr-shaol",
            "category": "Nyvarë",
            "title": "Kyr’shaol",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-kyr-shaol",
            "anchor": "fav-word-kyr-shaol",
            "meaning": "Galaxie Antirōsu"
        },
        {
            "key": "word:thar-kael",
            "category": "Nyvarë",
            "title": "Thar’kael",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-thar-kael",
            "anchor": "fav-word-thar-kael",
            "meaning": "Dvojhvězdná soustava devíti planet"
        },
        {
            "key": "word:sivrua",
            "category": "Nyvarë",
            "title": "Şivrűa",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-sivrua",
            "anchor": "fav-word-sivrua",
            "meaning": "Džunglový biom"
        },
        {
            "key": "word:aqcuarin",
            "category": "Nyvarë",
            "title": "Aqçuarïn",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-aqcuarin",
            "anchor": "fav-word-aqcuarin",
            "meaning": "Oceánský biom"
        },
        {
            "key": "word:shaqaar",
            "category": "Nyvarë",
            "title": "Shaqaar",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-shaqaar",
            "anchor": "fav-word-shaqaar",
            "meaning": "Pouštní biom"
        },
        {
            "key": "word:luravai",
            "category": "Nyvarë",
            "title": "Luravai",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-luravai",
            "anchor": "fav-word-luravai",
            "meaning": "Biom létajících ostrovů"
        },
        {
            "key": "word:muruven",
            "category": "Nyvarë",
            "title": "Muruven",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-muruven",
            "anchor": "fav-word-muruven",
            "meaning": "Mokřadní biom"
        },
        {
            "key": "word:vhalmir",
            "category": "Nyvarë",
            "title": "Vhalmir",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-vhalmir",
            "anchor": "fav-word-vhalmir",
            "meaning": "Ledový biom"
        },
        {
            "key": "word:mothana",
            "category": "Nyvarë",
            "title": "Møthaña",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-mothana",
            "anchor": "fav-word-mothana",
            "meaning": "Horský biom"
        },
        {
            "key": "word:velrahn",
            "category": "Nyvarë",
            "title": "Velrahn",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-velrahn",
            "anchor": "fav-word-velrahn",
            "meaning": "Jeskynní biom"
        },
        {
            "key": "word:ishvara",
            "category": "Nyvarë",
            "title": "Ishvara",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-ishvara",
            "anchor": "fav-word-ishvara",
            "meaning": "Tropické ostrovy"
        },
        {
            "key": "word:dravari",
            "category": "Nyvarë",
            "title": "Dravari",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-dravari",
            "anchor": "fav-word-dravari",
            "meaning": "Planiny"
        },
        {
            "key": "word:tzhorin",
            "category": "Nyvarë",
            "title": "Tzhorin",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-tzhorin",
            "anchor": "fav-word-tzhorin",
            "meaning": "Vulkanický biom"
        },
        {
            "key": "word:veyran",
            "category": "Nyvarë",
            "title": "Veyran",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-veyran",
            "anchor": "fav-word-veyran",
            "meaning": "Větrné stepi"
        },
        {
            "key": "word:cnaka",
            "category": "Nyvarë",
            "title": "Cñąka",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-cnaka",
            "anchor": "fav-word-cnaka",
            "meaning": "Chladivý dezert ze Şivrűy"
        },
        {
            "key": "word:esharow",
            "category": "Nyvarë",
            "title": "Esharow",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-esharow",
            "anchor": "fav-word-esharow",
            "meaning": "Název festivalu"
        },
        {
            "key": "word:ratherata",
            "category": "Nyvarë",
            "title": "Ratherata",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-ratherata",
            "anchor": "fav-word-ratherata",
            "meaning": "Název festivalu"
        },
        {
            "key": "word:aqereva",
            "category": "Nyvarë",
            "title": "Aqërëva",
            "page": "nyvare.html",
            "url": "nyvare.html#fav-word-aqereva",
            "anchor": "fav-word-aqereva",
            "meaning": "Jméno antirōské hudební skupiny"
        },
        {
            "key": "creature:piluin",
            "category": "Zvířata",
            "title": "Piluin",
            "page": "bestiar.html",
            "url": "bestiar.html#fav-creature-piluin",
            "anchor": "fav-creature-piluin"
        },
        {
            "key": "planet:antiros",
            "category": "Planety",
            "title": "Antirōs",
            "page": "vesmir.html",
            "url": "vesmir.html#fav-planet-antiros",
            "anchor": "fav-planet-antiros"
        },
        {
            "key": "product:tapeta",
            "category": "Produkty",
            "title": "Tapeta na mobil",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tapeta",
            "product": "tapeta"
        },
        {
            "key": "product:digital-02",
            "category": "Produkty",
            "title": "Tapeta na PC",
            "page": "eshop.html",
            "url": "eshop.html?produkt=digital-02",
            "product": "digital-02"
        },
        {
            "key": "product:digital-03",
            "category": "Produkty",
            "title": "Balíček tapet biomu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=digital-03",
            "product": "digital-03"
        },
        {
            "key": "product:emotikony",
            "category": "Produkty",
            "title": "Piluin emotikony",
            "page": "eshop.html",
            "url": "eshop.html?produkt=emotikony",
            "product": "emotikony"
        },
        {
            "key": "product:emotikony-anim",
            "category": "Produkty",
            "title": "Animované Piluin emotikony",
            "page": "eshop.html",
            "url": "eshop.html?produkt=emotikony-anim",
            "product": "emotikony-anim"
        },
        {
            "key": "product:digital-06",
            "category": "Produkty",
            "title": "Discord samolepky",
            "page": "eshop.html",
            "url": "eshop.html?produkt=digital-06",
            "product": "digital-06"
        },
        {
            "key": "product:digital-07",
            "category": "Produkty",
            "title": "Digitální plakáty",
            "page": "eshop.html",
            "url": "eshop.html?produkt=digital-07",
            "product": "digital-07"
        },
        {
            "key": "product:digital-08",
            "category": "Produkty",
            "title": "Digitální mapa Antirōsu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=digital-08",
            "product": "digital-08"
        },
        {
            "key": "product:nyvare",
            "category": "Produkty",
            "title": "Slovník Nyvarë – digitální",
            "page": "eshop.html",
            "url": "eshop.html?produkt=nyvare",
            "product": "nyvare"
        },
        {
            "key": "product:digital-10",
            "category": "Produkty",
            "title": "Digitální omalovánky",
            "page": "eshop.html",
            "url": "eshop.html?produkt=digital-10",
            "product": "digital-10"
        },
        {
            "key": "product:karta-ayru",
            "category": "Produkty",
            "title": "Personalizovaná karta Ayru",
            "page": "eshop.html",
            "url": "eshop.html?produkt=karta-ayru",
            "product": "karta-ayru"
        },
        {
            "key": "product:digital-12",
            "category": "Produkty",
            "title": "Streamovací overlay balíček",
            "page": "eshop.html",
            "url": "eshop.html?produkt=digital-12",
            "product": "digital-12"
        },
        {
            "key": "product:digital-13",
            "category": "Produkty",
            "title": "Digitální bestiář",
            "page": "eshop.html",
            "url": "eshop.html?produkt=digital-13",
            "product": "digital-13"
        },
        {
            "key": "product:clenstvi",
            "category": "Produkty",
            "title": "Prémiové měsíční členství",
            "page": "eshop.html",
            "url": "eshop.html?produkt=clenstvi",
            "product": "clenstvi"
        },
        {
            "key": "product:papir-01",
            "category": "Produkty",
            "title": "Samolepka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-01",
            "product": "papir-01"
        },
        {
            "key": "product:papir-02",
            "category": "Produkty",
            "title": "Holografická samolepka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-02",
            "product": "papir-02"
        },
        {
            "key": "product:papir-03",
            "category": "Produkty",
            "title": "Arch samolepek",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-03",
            "product": "papir-03"
        },
        {
            "key": "product:papir-04",
            "category": "Produkty",
            "title": "Pohlednice",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-04",
            "product": "papir-04"
        },
        {
            "key": "product:papir-05",
            "category": "Produkty",
            "title": "Záložka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-05",
            "product": "papir-05"
        },
        {
            "key": "product:papir-06",
            "category": "Produkty",
            "title": "Prémiová záložka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-06",
            "product": "papir-06"
        },
        {
            "key": "product:papir-07",
            "category": "Produkty",
            "title": "Plakát A4",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-07",
            "product": "papir-07"
        },
        {
            "key": "product:papir-08",
            "category": "Produkty",
            "title": "Plakát A3",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-08",
            "product": "papir-08"
        },
        {
            "key": "product:papir-09",
            "category": "Produkty",
            "title": "Plakát A2",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-09",
            "product": "papir-09"
        },
        {
            "key": "product:papir-10",
            "category": "Produkty",
            "title": "Zápisník",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-10",
            "product": "papir-10"
        },
        {
            "key": "product:papir-11",
            "category": "Produkty",
            "title": "Diář",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-11",
            "product": "papir-11"
        },
        {
            "key": "product:papir-12",
            "category": "Produkty",
            "title": "Stolní kalendář",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-12",
            "product": "papir-12"
        },
        {
            "key": "product:papir-13",
            "category": "Produkty",
            "title": "Nástěnný kalendář",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-13",
            "product": "papir-13"
        },
        {
            "key": "product:papir-14",
            "category": "Produkty",
            "title": "Sběratelská karta",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-14",
            "product": "papir-14"
        },
        {
            "key": "product:karty",
            "category": "Produkty",
            "title": "Sběratelské karty Ayru – balíček 10 karet",
            "page": "eshop.html",
            "url": "eshop.html?produkt=karty",
            "product": "karty"
        },
        {
            "key": "product:papir-16",
            "category": "Produkty",
            "title": "Dárkový balicí papír",
            "page": "eshop.html",
            "url": "eshop.html?produkt=papir-16",
            "product": "papir-16"
        },
        {
            "key": "product:plakat",
            "category": "Produkty",
            "title": "Plakát Thar’kael A3",
            "page": "eshop.html",
            "url": "eshop.html?produkt=plakat",
            "product": "plakat"
        },
        {
            "key": "product:tricko",
            "category": "Produkty",
            "title": "Tričko Dvě slunce",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tricko",
            "product": "tricko"
        },
        {
            "key": "product:obleceni-02",
            "category": "Produkty",
            "title": "Oversize tričko",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-02",
            "product": "obleceni-02"
        },
        {
            "key": "product:obleceni-03",
            "category": "Produkty",
            "title": "Crop top",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-03",
            "product": "obleceni-03"
        },
        {
            "key": "product:obleceni-04",
            "category": "Produkty",
            "title": "Tílko",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-04",
            "product": "obleceni-04"
        },
        {
            "key": "product:obleceni-05",
            "category": "Produkty",
            "title": "Tričko s dlouhým rukávem",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-05",
            "product": "obleceni-05"
        },
        {
            "key": "product:obleceni-06",
            "category": "Produkty",
            "title": "Mikina bez kapuce",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-06",
            "product": "obleceni-06"
        },
        {
            "key": "product:obleceni-07",
            "category": "Produkty",
            "title": "Mikina s kapucí",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-07",
            "product": "obleceni-07"
        },
        {
            "key": "product:obleceni-08",
            "category": "Produkty",
            "title": "Mikina na zip",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-08",
            "product": "obleceni-08"
        },
        {
            "key": "product:obleceni-09",
            "category": "Produkty",
            "title": "Tepláky",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-09",
            "product": "obleceni-09"
        },
        {
            "key": "product:obleceni-10",
            "category": "Produkty",
            "title": "Legíny",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-10",
            "product": "obleceni-10"
        },
        {
            "key": "product:obleceni-11",
            "category": "Produkty",
            "title": "Pyžamo",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-11",
            "product": "obleceni-11"
        },
        {
            "key": "product:obleceni-12",
            "category": "Produkty",
            "title": "Ponožky",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-12",
            "product": "obleceni-12"
        },
        {
            "key": "product:obleceni-13",
            "category": "Produkty",
            "title": "Kšiltovka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-13",
            "product": "obleceni-13"
        },
        {
            "key": "product:obleceni-14",
            "category": "Produkty",
            "title": "Zimní čepice",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-14",
            "product": "obleceni-14"
        },
        {
            "key": "product:obleceni-15",
            "category": "Produkty",
            "title": "Šála",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-15",
            "product": "obleceni-15"
        },
        {
            "key": "product:obleceni-16",
            "category": "Produkty",
            "title": "Prémiová vyšívaná bunda",
            "page": "eshop.html",
            "url": "eshop.html?produkt=obleceni-16",
            "product": "obleceni-16"
        },
        {
            "key": "product:tasky-01",
            "category": "Produkty",
            "title": "Plátěná taška",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-01",
            "product": "tasky-01"
        },
        {
            "key": "product:tasky-02",
            "category": "Produkty",
            "title": "Vak na záda",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-02",
            "product": "tasky-02"
        },
        {
            "key": "product:tasky-03",
            "category": "Produkty",
            "title": "Kosmetická taštička",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-03",
            "product": "tasky-03"
        },
        {
            "key": "product:tasky-04",
            "category": "Produkty",
            "title": "Penál",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-04",
            "product": "tasky-04"
        },
        {
            "key": "product:tasky-05",
            "category": "Produkty",
            "title": "Peněženka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-05",
            "product": "tasky-05"
        },
        {
            "key": "product:tasky-06",
            "category": "Produkty",
            "title": "Ledvinka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-06",
            "product": "tasky-06"
        },
        {
            "key": "product:tasky-07",
            "category": "Produkty",
            "title": "Kabelka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-07",
            "product": "tasky-07"
        },
        {
            "key": "product:tasky-08",
            "category": "Produkty",
            "title": "Batoh",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-08",
            "product": "tasky-08"
        },
        {
            "key": "product:tasky-09",
            "category": "Produkty",
            "title": "Cestovní taška",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-09",
            "product": "tasky-09"
        },
        {
            "key": "product:tasky-10",
            "category": "Produkty",
            "title": "Obal na notebook",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tasky-10",
            "product": "tasky-10"
        },
        {
            "key": "product:plys-01",
            "category": "Produkty",
            "title": "Mini plyšová klíčenka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=plys-01",
            "product": "plys-01"
        },
        {
            "key": "product:plys-02",
            "category": "Produkty",
            "title": "Mini Piluin – 10–15 cm",
            "page": "eshop.html",
            "url": "eshop.html?produkt=plys-02",
            "product": "plys-02"
        },
        {
            "key": "product:piluin",
            "category": "Produkty",
            "title": "Plyšový Piluin – 20–25 cm",
            "page": "eshop.html",
            "url": "eshop.html?produkt=piluin",
            "product": "piluin"
        },
        {
            "key": "product:plys-04",
            "category": "Produkty",
            "title": "Piluin – 35–40 cm",
            "page": "eshop.html",
            "url": "eshop.html?produkt=plys-04",
            "product": "plys-04"
        },
        {
            "key": "product:plys-05",
            "category": "Produkty",
            "title": "Obrovský Piluin – 60 cm",
            "page": "eshop.html",
            "url": "eshop.html?produkt=plys-05",
            "product": "plys-05"
        },
        {
            "key": "product:plys-06",
            "category": "Produkty",
            "title": "Plyšová fauna biomů",
            "page": "eshop.html",
            "url": "eshop.html?produkt=plys-06",
            "product": "plys-06"
        },
        {
            "key": "product:plys-07",
            "category": "Produkty",
            "title": "Plyšová postava Ayru",
            "page": "eshop.html",
            "url": "eshop.html?produkt=plys-07",
            "product": "plys-07"
        },
        {
            "key": "product:plys-08",
            "category": "Produkty",
            "title": "Plyšový polštář",
            "page": "eshop.html",
            "url": "eshop.html?produkt=plys-08",
            "product": "plys-08"
        },
        {
            "key": "product:plys-09",
            "category": "Produkty",
            "title": "Limitovaný sběratelský plyšák",
            "page": "eshop.html",
            "url": "eshop.html?produkt=plys-09",
            "product": "plys-09"
        },
        {
            "key": "product:sber-01",
            "category": "Produkty",
            "title": "Placka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-01",
            "product": "sber-01"
        },
        {
            "key": "product:sber-02",
            "category": "Produkty",
            "title": "Magnet",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-02",
            "product": "sber-02"
        },
        {
            "key": "product:sber-03",
            "category": "Produkty",
            "title": "Akrylová klíčenka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-03",
            "product": "sber-03"
        },
        {
            "key": "product:sber-04",
            "category": "Produkty",
            "title": "Kovová klíčenka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-04",
            "product": "sber-04"
        },
        {
            "key": "product:sber-05",
            "category": "Produkty",
            "title": "Smaltovaný odznak",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-05",
            "product": "sber-05"
        },
        {
            "key": "product:sber-06",
            "category": "Produkty",
            "title": "Vyšívaná nášivka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-06",
            "product": "sber-06"
        },
        {
            "key": "product:sber-07",
            "category": "Produkty",
            "title": "Akrylová stojací figurka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-07",
            "product": "sber-07"
        },
        {
            "key": "product:sber-08",
            "category": "Produkty",
            "title": "Mini 3D figurka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-08",
            "product": "sber-08"
        },
        {
            "key": "product:sber-09",
            "category": "Produkty",
            "title": "Figurka fauny",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-09",
            "product": "sber-09"
        },
        {
            "key": "product:sber-10",
            "category": "Produkty",
            "title": "Figurka Ayru",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-10",
            "product": "sber-10"
        },
        {
            "key": "product:sber-11",
            "category": "Produkty",
            "title": "Ručně malovaná figurka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-11",
            "product": "sber-11"
        },
        {
            "key": "product:sber-12",
            "category": "Produkty",
            "title": "Sběratelská soška Sae’vorynu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-12",
            "product": "sber-12"
        },
        {
            "key": "product:sber-13",
            "category": "Produkty",
            "title": "Mystery box s figurkou",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sber-13",
            "product": "sber-13"
        },
        {
            "key": "product:sperky-01",
            "category": "Produkty",
            "title": "Náramek v barvách kmene",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sperky-01",
            "product": "sperky-01"
        },
        {
            "key": "product:sperky-02",
            "category": "Produkty",
            "title": "Náušnice",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sperky-02",
            "product": "sperky-02"
        },
        {
            "key": "product:sperky-03",
            "category": "Produkty",
            "title": "Náhrdelník s totemem",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sperky-03",
            "product": "sperky-03"
        },
        {
            "key": "product:sperky-04",
            "category": "Produkty",
            "title": "Prsten",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sperky-04",
            "product": "sperky-04"
        },
        {
            "key": "product:amulet",
            "category": "Produkty",
            "title": "Amulet Kaeli",
            "page": "eshop.html",
            "url": "eshop.html?produkt=amulet",
            "product": "amulet"
        },
        {
            "key": "product:sperky-06",
            "category": "Produkty",
            "title": "Brož",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sperky-06",
            "product": "sperky-06"
        },
        {
            "key": "product:sperky-07",
            "category": "Produkty",
            "title": "Spona do vlasů",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sperky-07",
            "product": "sperky-07"
        },
        {
            "key": "product:sperky-08",
            "category": "Produkty",
            "title": "Gumička do vlasů",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sperky-08",
            "product": "sperky-08"
        },
        {
            "key": "product:sperky-09",
            "category": "Produkty",
            "title": "Sběratelský medailon",
            "page": "eshop.html",
            "url": "eshop.html?produkt=sperky-09",
            "product": "sperky-09"
        },
        {
            "key": "product:domov-01",
            "category": "Produkty",
            "title": "Dekorační polštář",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-01",
            "product": "domov-01"
        },
        {
            "key": "product:domov-02",
            "category": "Produkty",
            "title": "Povlak na polštář",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-02",
            "product": "domov-02"
        },
        {
            "key": "product:domov-03",
            "category": "Produkty",
            "title": "Deka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-03",
            "product": "domov-03"
        },
        {
            "key": "product:domov-04",
            "category": "Produkty",
            "title": "Povlečení",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-04",
            "product": "domov-04"
        },
        {
            "key": "product:domov-05",
            "category": "Produkty",
            "title": "Ručník",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-05",
            "product": "domov-05"
        },
        {
            "key": "product:domov-06",
            "category": "Produkty",
            "title": "Osuška",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-06",
            "product": "domov-06"
        },
        {
            "key": "product:domov-07",
            "category": "Produkty",
            "title": "Nástěnná tapiserie",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-07",
            "product": "domov-07"
        },
        {
            "key": "product:domov-08",
            "category": "Produkty",
            "title": "Nástěnné hodiny",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-08",
            "product": "domov-08"
        },
        {
            "key": "product:domov-09",
            "category": "Produkty",
            "title": "Obraz na plátně",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-09",
            "product": "domov-09"
        },
        {
            "key": "product:domov-10",
            "category": "Produkty",
            "title": "Dekorační kobereček",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-10",
            "product": "domov-10"
        },
        {
            "key": "product:domov-11",
            "category": "Produkty",
            "title": "LED dekorace",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-11",
            "product": "domov-11"
        },
        {
            "key": "product:domov-12",
            "category": "Produkty",
            "title": "Noční lampička Piluin",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-12",
            "product": "domov-12"
        },
        {
            "key": "product:domov-13",
            "category": "Produkty",
            "title": "Sněhová koule",
            "page": "eshop.html",
            "url": "eshop.html?produkt=domov-13",
            "product": "domov-13"
        },
        {
            "key": "product:kuchyn-01",
            "category": "Produkty",
            "title": "Keramický hrnek",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-01",
            "product": "kuchyn-01"
        },
        {
            "key": "product:kuchyn-02",
            "category": "Produkty",
            "title": "Magický hrnek měnící barvu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-02",
            "product": "kuchyn-02"
        },
        {
            "key": "product:kuchyn-03",
            "category": "Produkty",
            "title": "Smaltovaný hrnek",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-03",
            "product": "kuchyn-03"
        },
        {
            "key": "product:kuchyn-04",
            "category": "Produkty",
            "title": "Sklenice",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-04",
            "product": "kuchyn-04"
        },
        {
            "key": "product:kuchyn-05",
            "category": "Produkty",
            "title": "Termohrnek",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-05",
            "product": "kuchyn-05"
        },
        {
            "key": "product:kuchyn-06",
            "category": "Produkty",
            "title": "Láhev na vodu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-06",
            "product": "kuchyn-06"
        },
        {
            "key": "product:kuchyn-07",
            "category": "Produkty",
            "title": "Talíř",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-07",
            "product": "kuchyn-07"
        },
        {
            "key": "product:kuchyn-08",
            "category": "Produkty",
            "title": "Miska",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-08",
            "product": "kuchyn-08"
        },
        {
            "key": "product:kuchyn-09",
            "category": "Produkty",
            "title": "Podtácek",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-09",
            "product": "kuchyn-09"
        },
        {
            "key": "product:kuchyn-10",
            "category": "Produkty",
            "title": "Sada podtácků",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-10",
            "product": "kuchyn-10"
        },
        {
            "key": "product:kuchyn-11",
            "category": "Produkty",
            "title": "Kuchyňská zástěra",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-11",
            "product": "kuchyn-11"
        },
        {
            "key": "product:kuchyn-12",
            "category": "Produkty",
            "title": "Dárková sada nádobí",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kuchyn-12",
            "product": "kuchyn-12"
        },
        {
            "key": "product:tech-01",
            "category": "Produkty",
            "title": "Kryt na mobil",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tech-01",
            "product": "tech-01"
        },
        {
            "key": "product:tech-02",
            "category": "Produkty",
            "title": "Držák na mobil",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tech-02",
            "product": "tech-02"
        },
        {
            "key": "product:tech-03",
            "category": "Produkty",
            "title": "Malá podložka pod myš",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tech-03",
            "product": "tech-03"
        },
        {
            "key": "product:tech-04",
            "category": "Produkty",
            "title": "Herní podložka XXL",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tech-04",
            "product": "tech-04"
        },
        {
            "key": "product:tech-05",
            "category": "Produkty",
            "title": "Kryt na sluchátka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tech-05",
            "product": "tech-05"
        },
        {
            "key": "product:tech-06",
            "category": "Produkty",
            "title": "Polepy na notebook",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tech-06",
            "product": "tech-06"
        },
        {
            "key": "product:tech-07",
            "category": "Produkty",
            "title": "Pouzdro na tablet",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tech-07",
            "product": "tech-07"
        },
        {
            "key": "product:tech-08",
            "category": "Produkty",
            "title": "USB disk v originálním designu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tech-08",
            "product": "tech-08"
        },
        {
            "key": "product:tech-09",
            "category": "Produkty",
            "title": "Sběratelská klávesová klávesa",
            "page": "eshop.html",
            "url": "eshop.html?produkt=tech-09",
            "product": "tech-09"
        },
        {
            "key": "product:knihy-01",
            "category": "Produkty",
            "title": "Encyklopedie Ayru",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-01",
            "product": "knihy-01"
        },
        {
            "key": "product:knihy-02",
            "category": "Produkty",
            "title": "Velký bestiář Antirōsu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-02",
            "product": "knihy-02"
        },
        {
            "key": "product:knihy-03",
            "category": "Produkty",
            "title": "Encyklopedie flóry",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-03",
            "product": "knihy-03"
        },
        {
            "key": "product:knihy-04",
            "category": "Produkty",
            "title": "Slovník Nyvarë – tištěný",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-04",
            "product": "knihy-04"
        },
        {
            "key": "product:knihy-05",
            "category": "Produkty",
            "title": "Historie Antirōsu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-05",
            "product": "knihy-05"
        },
        {
            "key": "product:atlas",
            "category": "Produkty",
            "title": "Atlas Antirōsu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=atlas",
            "product": "atlas"
        },
        {
            "key": "product:knihy-07",
            "category": "Produkty",
            "title": "Encyklopedie galaxie Kyr’shaol",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-07",
            "product": "knihy-07"
        },
        {
            "key": "product:knihy-08",
            "category": "Produkty",
            "title": "Román",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-08",
            "product": "knihy-08"
        },
        {
            "key": "product:knihy-09",
            "category": "Produkty",
            "title": "Komiks",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-09",
            "product": "knihy-09"
        },
        {
            "key": "product:knihy-10",
            "category": "Produkty",
            "title": "Artbook",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-10",
            "product": "knihy-10"
        },
        {
            "key": "product:knihy-11",
            "category": "Produkty",
            "title": "Omalovánky",
            "page": "eshop.html",
            "url": "eshop.html?produkt=knihy-11",
            "product": "knihy-11"
        },
        {
            "key": "product:hry-01",
            "category": "Produkty",
            "title": "Pexeso s faunou",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-01",
            "product": "hry-01"
        },
        {
            "key": "product:hry-02",
            "category": "Produkty",
            "title": "Puzzle – 100 dílků",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-02",
            "product": "hry-02"
        },
        {
            "key": "product:hry-03",
            "category": "Produkty",
            "title": "Puzzle – 500 dílků",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-03",
            "product": "hry-03"
        },
        {
            "key": "product:hry-04",
            "category": "Produkty",
            "title": "Puzzle – 1 000 dílků",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-04",
            "product": "hry-04"
        },
        {
            "key": "product:hry-05",
            "category": "Produkty",
            "title": "Hrací karty",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-05",
            "product": "hry-05"
        },
        {
            "key": "product:hry-06",
            "category": "Produkty",
            "title": "Karetní hra Antirōs",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-06",
            "product": "hry-06"
        },
        {
            "key": "product:hry-07",
            "category": "Produkty",
            "title": "Sběratelská karetní hra",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-07",
            "product": "hry-07"
        },
        {
            "key": "product:hry-08",
            "category": "Produkty",
            "title": "Sada herních kostek",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-08",
            "product": "hry-08"
        },
        {
            "key": "product:hry-09",
            "category": "Produkty",
            "title": "Desková hra Antirōs",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-09",
            "product": "hry-09"
        },
        {
            "key": "product:hry-10",
            "category": "Produkty",
            "title": "Prémiová desková hra",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-10",
            "product": "hry-10"
        },
        {
            "key": "product:hry-11",
            "category": "Produkty",
            "title": "Stolní RPG příručka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=hry-11",
            "product": "hry-11"
        },
        {
            "key": "product:vune-01",
            "category": "Produkty",
            "title": "Malá vonná svíčka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=vune-01",
            "product": "vune-01"
        },
        {
            "key": "product:vune-02",
            "category": "Produkty",
            "title": "Sójová svíčka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=vune-02",
            "product": "vune-02"
        },
        {
            "key": "product:vune-03",
            "category": "Produkty",
            "title": "Prémiová svíčka biomu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=vune-03",
            "product": "vune-03"
        },
        {
            "key": "product:vune-04",
            "category": "Produkty",
            "title": "Vonný vosk",
            "page": "eshop.html",
            "url": "eshop.html?produkt=vune-04",
            "product": "vune-04"
        },
        {
            "key": "product:vune-05",
            "category": "Produkty",
            "title": "Aroma difuzér",
            "page": "eshop.html",
            "url": "eshop.html?produkt=vune-05",
            "product": "vune-05"
        },
        {
            "key": "product:vune-06",
            "category": "Produkty",
            "title": "Bytový vonný sprej",
            "page": "eshop.html",
            "url": "eshop.html?produkt=vune-06",
            "product": "vune-06"
        },
        {
            "key": "product:vune-07",
            "category": "Produkty",
            "title": "Dárková sada svíček",
            "page": "eshop.html",
            "url": "eshop.html?produkt=vune-07",
            "product": "vune-07"
        },
        {
            "key": "product:kosmetika-01",
            "category": "Produkty",
            "title": "Balzám na rty",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-01",
            "product": "kosmetika-01"
        },
        {
            "key": "product:kosmetika-02",
            "category": "Produkty",
            "title": "Mýdlo",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-02",
            "product": "kosmetika-02"
        },
        {
            "key": "product:kosmetika-03",
            "category": "Produkty",
            "title": "Sprchový gel",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-03",
            "product": "kosmetika-03"
        },
        {
            "key": "product:kosmetika-04",
            "category": "Produkty",
            "title": "Šampon",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-04",
            "product": "kosmetika-04"
        },
        {
            "key": "product:kosmetika-05",
            "category": "Produkty",
            "title": "Tělový peeling",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-05",
            "product": "kosmetika-05"
        },
        {
            "key": "product:kosmetika-06",
            "category": "Produkty",
            "title": "Tělové mléko",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-06",
            "product": "kosmetika-06"
        },
        {
            "key": "product:kosmetika-07",
            "category": "Produkty",
            "title": "Krém na ruce",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-07",
            "product": "kosmetika-07"
        },
        {
            "key": "product:kosmetika-08",
            "category": "Produkty",
            "title": "Pleťový krém",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-08",
            "product": "kosmetika-08"
        },
        {
            "key": "product:kosmetika-09",
            "category": "Produkty",
            "title": "Koupelová bomba",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-09",
            "product": "kosmetika-09"
        },
        {
            "key": "product:kosmetika-10",
            "category": "Produkty",
            "title": "Koupelová sůl",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-10",
            "product": "kosmetika-10"
        },
        {
            "key": "product:kosmetika-11",
            "category": "Produkty",
            "title": "Lesk na rty",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-11",
            "product": "kosmetika-11"
        },
        {
            "key": "product:kosmetika-12",
            "category": "Produkty",
            "title": "Paletka očních stínů",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-12",
            "product": "kosmetika-12"
        },
        {
            "key": "product:kosmetika-13",
            "category": "Produkty",
            "title": "Parfém 30 ml",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-13",
            "product": "kosmetika-13"
        },
        {
            "key": "product:kosmetika-14",
            "category": "Produkty",
            "title": "Parfém 50 ml",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-14",
            "product": "kosmetika-14"
        },
        {
            "key": "product:kosmetika-15",
            "category": "Produkty",
            "title": "Kosmetický dárkový set",
            "page": "eshop.html",
            "url": "eshop.html?produkt=kosmetika-15",
            "product": "kosmetika-15"
        },
        {
            "key": "product:jidlo-01",
            "category": "Produkty",
            "title": "Bylinný čaj",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-01",
            "product": "jidlo-01"
        },
        {
            "key": "product:jidlo-02",
            "category": "Produkty",
            "title": "Ovocný čaj",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-02",
            "product": "jidlo-02"
        },
        {
            "key": "product:jidlo-03",
            "category": "Produkty",
            "title": "Prémiová čajová směs",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-03",
            "product": "jidlo-03"
        },
        {
            "key": "product:jidlo-04",
            "category": "Produkty",
            "title": "Dárková kolekce čajů",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-04",
            "product": "jidlo-04"
        },
        {
            "key": "product:jidlo-05",
            "category": "Produkty",
            "title": "Káva",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-05",
            "product": "jidlo-05"
        },
        {
            "key": "product:jidlo-06",
            "category": "Produkty",
            "title": "Horká čokoláda",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-06",
            "product": "jidlo-06"
        },
        {
            "key": "product:jidlo-07",
            "category": "Produkty",
            "title": "Čokoládová tabulka",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-07",
            "product": "jidlo-07"
        },
        {
            "key": "product:jidlo-08",
            "category": "Produkty",
            "title": "Med v designovém balení",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-08",
            "product": "jidlo-08"
        },
        {
            "key": "product:jidlo-09",
            "category": "Produkty",
            "title": "Bylinné směsi",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-09",
            "product": "jidlo-09"
        },
        {
            "key": "product:jidlo-10",
            "category": "Produkty",
            "title": "Nealkoholický fantasy nápoj",
            "page": "eshop.html",
            "url": "eshop.html?produkt=jidlo-10",
            "product": "jidlo-10"
        },
        {
            "key": "product:cosplay-01",
            "category": "Produkty",
            "title": "Uši Ayru",
            "page": "eshop.html",
            "url": "eshop.html?produkt=cosplay-01",
            "product": "cosplay-01"
        },
        {
            "key": "product:cosplay-02",
            "category": "Produkty",
            "title": "Ocas Ayru s Kaeli",
            "page": "eshop.html",
            "url": "eshop.html?produkt=cosplay-02",
            "product": "cosplay-02"
        },
        {
            "key": "product:cosplay-03",
            "category": "Produkty",
            "title": "Fantasy maska",
            "page": "eshop.html",
            "url": "eshop.html?produkt=cosplay-03",
            "product": "cosplay-03"
        },
        {
            "key": "product:cosplay-04",
            "category": "Produkty",
            "title": "Kmenové ozdoby",
            "page": "eshop.html",
            "url": "eshop.html?produkt=cosplay-04",
            "product": "cosplay-04"
        },
        {
            "key": "product:cosplay-05",
            "category": "Produkty",
            "title": "Kmenový kostým",
            "page": "eshop.html",
            "url": "eshop.html?produkt=cosplay-05",
            "product": "cosplay-05"
        },
        {
            "key": "product:cosplay-06",
            "category": "Produkty",
            "title": "Kompletní prémiový kostým Ayru",
            "page": "eshop.html",
            "url": "eshop.html?produkt=cosplay-06",
            "product": "cosplay-06"
        },
        {
            "key": "product:cosplay-07",
            "category": "Produkty",
            "title": "Digitální střih na kostým",
            "page": "eshop.html",
            "url": "eshop.html?produkt=cosplay-07",
            "product": "cosplay-07"
        },
        {
            "key": "product:limit-01",
            "category": "Produkty",
            "title": "Piluin Starter Box",
            "page": "eshop.html",
            "url": "eshop.html?produkt=limit-01",
            "product": "limit-01"
        },
        {
            "key": "product:limit-02",
            "category": "Produkty",
            "title": "Dárková sada kmene",
            "page": "eshop.html",
            "url": "eshop.html?produkt=limit-02",
            "product": "limit-02"
        },
        {
            "key": "product:limit-03",
            "category": "Produkty",
            "title": "Dárková sada biomu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=limit-03",
            "product": "limit-03"
        },
        {
            "key": "product:limit-04",
            "category": "Produkty",
            "title": "Sběratelský mystery box",
            "page": "eshop.html",
            "url": "eshop.html?produkt=limit-04",
            "product": "limit-04"
        },
        {
            "key": "product:limit-05",
            "category": "Produkty",
            "title": "Narozeninový box",
            "page": "eshop.html",
            "url": "eshop.html?produkt=limit-05",
            "product": "limit-05"
        },
        {
            "key": "product:limit-06",
            "category": "Produkty",
            "title": "Vánoční kolekce",
            "page": "eshop.html",
            "url": "eshop.html?produkt=limit-06",
            "product": "limit-06"
        },
        {
            "key": "product:limit-07",
            "category": "Produkty",
            "title": "Antirōs Collector Box",
            "page": "eshop.html",
            "url": "eshop.html?produkt=limit-07",
            "product": "limit-07"
        },
        {
            "key": "product:limit-08",
            "category": "Produkty",
            "title": "Adventní kalendář",
            "page": "eshop.html",
            "url": "eshop.html?produkt=limit-08",
            "product": "limit-08"
        },
        {
            "key": "product:media-01",
            "category": "Produkty",
            "title": "Hudební album Antirōsu",
            "page": "eshop.html",
            "url": "eshop.html?produkt=media-01",
            "product": "media-01"
        },
        {
            "key": "product:media-02",
            "category": "Produkty",
            "title": "Audiokniha",
            "page": "eshop.html",
            "url": "eshop.html?produkt=media-02",
            "product": "media-02"
        },
        {
            "key": "product:media-03",
            "category": "Produkty",
            "title": "Malá mobilní hra",
            "page": "eshop.html",
            "url": "eshop.html?produkt=media-03",
            "product": "media-03"
        },
        {
            "key": "product:media-04",
            "category": "Produkty",
            "title": "Menší PC hra",
            "page": "eshop.html",
            "url": "eshop.html?produkt=media-04",
            "product": "media-04"
        },
        {
            "key": "product:media-05",
            "category": "Produkty",
            "title": "Rozsáhlá RPG hra",
            "page": "eshop.html",
            "url": "eshop.html?produkt=media-05",
            "product": "media-05"
        },
        {
            "key": "product:media-06",
            "category": "Produkty",
            "title": "Herní rozšíření",
            "page": "eshop.html",
            "url": "eshop.html?produkt=media-06",
            "product": "media-06"
        },
        {
            "key": "product:ency-sivrua-standard",
            "category": "Produkty",
            "title": "Encyklopedie Şivrűa – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-sivrua-standard",
            "product": "ency-sivrua-standard"
        },
        {
            "key": "product:ency-sivrua-collector",
            "category": "Produkty",
            "title": "Encyklopedie Şivrűa – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-sivrua-collector",
            "product": "ency-sivrua-collector"
        },
        {
            "key": "product:ency-sivrua-first",
            "category": "Produkty",
            "title": "Encyklopedie Şivrűa – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-sivrua-first",
            "product": "ency-sivrua-first"
        },
        {
            "key": "product:ency-aquarin-standard",
            "category": "Produkty",
            "title": "Encyklopedie Aqçuarïn – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-aquarin-standard",
            "product": "ency-aquarin-standard"
        },
        {
            "key": "product:ency-aquarin-collector",
            "category": "Produkty",
            "title": "Encyklopedie Aqçuarïn – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-aquarin-collector",
            "product": "ency-aquarin-collector"
        },
        {
            "key": "product:ency-aquarin-first",
            "category": "Produkty",
            "title": "Encyklopedie Aqçuarïn – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-aquarin-first",
            "product": "ency-aquarin-first"
        },
        {
            "key": "product:ency-shaqaar-standard",
            "category": "Produkty",
            "title": "Encyklopedie Shaqaar – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-shaqaar-standard",
            "product": "ency-shaqaar-standard"
        },
        {
            "key": "product:ency-shaqaar-collector",
            "category": "Produkty",
            "title": "Encyklopedie Shaqaar – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-shaqaar-collector",
            "product": "ency-shaqaar-collector"
        },
        {
            "key": "product:ency-shaqaar-first",
            "category": "Produkty",
            "title": "Encyklopedie Shaqaar – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-shaqaar-first",
            "product": "ency-shaqaar-first"
        },
        {
            "key": "product:ency-luravai-standard",
            "category": "Produkty",
            "title": "Encyklopedie Luravai – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-luravai-standard",
            "product": "ency-luravai-standard"
        },
        {
            "key": "product:ency-luravai-collector",
            "category": "Produkty",
            "title": "Encyklopedie Luravai – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-luravai-collector",
            "product": "ency-luravai-collector"
        },
        {
            "key": "product:ency-luravai-first",
            "category": "Produkty",
            "title": "Encyklopedie Luravai – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-luravai-first",
            "product": "ency-luravai-first"
        },
        {
            "key": "product:ency-muruven-standard",
            "category": "Produkty",
            "title": "Encyklopedie Muruven – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-muruven-standard",
            "product": "ency-muruven-standard"
        },
        {
            "key": "product:ency-muruven-collector",
            "category": "Produkty",
            "title": "Encyklopedie Muruven – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-muruven-collector",
            "product": "ency-muruven-collector"
        },
        {
            "key": "product:ency-muruven-first",
            "category": "Produkty",
            "title": "Encyklopedie Muruven – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-muruven-first",
            "product": "ency-muruven-first"
        },
        {
            "key": "product:ency-vhalmir-standard",
            "category": "Produkty",
            "title": "Encyklopedie Vhalmir – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-vhalmir-standard",
            "product": "ency-vhalmir-standard"
        },
        {
            "key": "product:ency-vhalmir-collector",
            "category": "Produkty",
            "title": "Encyklopedie Vhalmir – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-vhalmir-collector",
            "product": "ency-vhalmir-collector"
        },
        {
            "key": "product:ency-vhalmir-first",
            "category": "Produkty",
            "title": "Encyklopedie Vhalmir – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-vhalmir-first",
            "product": "ency-vhalmir-first"
        },
        {
            "key": "product:ency-mothana-standard",
            "category": "Produkty",
            "title": "Encyklopedie Møthaña – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-mothana-standard",
            "product": "ency-mothana-standard"
        },
        {
            "key": "product:ency-mothana-collector",
            "category": "Produkty",
            "title": "Encyklopedie Møthaña – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-mothana-collector",
            "product": "ency-mothana-collector"
        },
        {
            "key": "product:ency-mothana-first",
            "category": "Produkty",
            "title": "Encyklopedie Møthaña – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-mothana-first",
            "product": "ency-mothana-first"
        },
        {
            "key": "product:ency-velrahn-standard",
            "category": "Produkty",
            "title": "Encyklopedie Velrahn – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-velrahn-standard",
            "product": "ency-velrahn-standard"
        },
        {
            "key": "product:ency-velrahn-collector",
            "category": "Produkty",
            "title": "Encyklopedie Velrahn – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-velrahn-collector",
            "product": "ency-velrahn-collector"
        },
        {
            "key": "product:ency-velrahn-first",
            "category": "Produkty",
            "title": "Encyklopedie Velrahn – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-velrahn-first",
            "product": "ency-velrahn-first"
        },
        {
            "key": "product:ency-ishvara-standard",
            "category": "Produkty",
            "title": "Encyklopedie Ishvara – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-ishvara-standard",
            "product": "ency-ishvara-standard"
        },
        {
            "key": "product:ency-ishvara-collector",
            "category": "Produkty",
            "title": "Encyklopedie Ishvara – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-ishvara-collector",
            "product": "ency-ishvara-collector"
        },
        {
            "key": "product:ency-ishvara-first",
            "category": "Produkty",
            "title": "Encyklopedie Ishvara – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-ishvara-first",
            "product": "ency-ishvara-first"
        },
        {
            "key": "product:ency-dravari-standard",
            "category": "Produkty",
            "title": "Encyklopedie Dravari – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-dravari-standard",
            "product": "ency-dravari-standard"
        },
        {
            "key": "product:ency-dravari-collector",
            "category": "Produkty",
            "title": "Encyklopedie Dravari – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-dravari-collector",
            "product": "ency-dravari-collector"
        },
        {
            "key": "product:ency-dravari-first",
            "category": "Produkty",
            "title": "Encyklopedie Dravari – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-dravari-first",
            "product": "ency-dravari-first"
        },
        {
            "key": "product:ency-tzhorin-standard",
            "category": "Produkty",
            "title": "Encyklopedie Tzhorin – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-tzhorin-standard",
            "product": "ency-tzhorin-standard"
        },
        {
            "key": "product:ency-tzhorin-collector",
            "category": "Produkty",
            "title": "Encyklopedie Tzhorin – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-tzhorin-collector",
            "product": "ency-tzhorin-collector"
        },
        {
            "key": "product:ency-tzhorin-first",
            "category": "Produkty",
            "title": "Encyklopedie Tzhorin – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-tzhorin-first",
            "product": "ency-tzhorin-first"
        },
        {
            "key": "product:ency-veyran-standard",
            "category": "Produkty",
            "title": "Encyklopedie Veyran – Standard",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-veyran-standard",
            "product": "ency-veyran-standard"
        },
        {
            "key": "product:ency-veyran-collector",
            "category": "Produkty",
            "title": "Encyklopedie Veyran – Collector",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-veyran-collector",
            "product": "ency-veyran-collector"
        },
        {
            "key": "product:ency-veyran-first",
            "category": "Produkty",
            "title": "Encyklopedie Veyran – First Edition",
            "page": "eshop.html",
            "url": "eshop.html?produkt=ency-veyran-first",
            "product": "ency-veyran-first"
        }
    ];
    const byKey = new Map(CATALOG.map(i => [i.key, i]));
    const page = location.pathname.split('/').pop() || 'index.html';
    const profile = page === 'profil.html';
    const entries = CATALOG.filter(i => i.page === page);
    if (!profile && !entries.length) return;
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'favorites.css?v=1';
    document.head.append(css);
    let client, user = null, saved = new Set(), ready = false, failure = false, filter = 'all', query = '', generation = 0, initPromise, observed = false;
    const pending = new Set();
    const el = (tag, cls, text) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    };
    function script(src) {
        return new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = src;
            s.onload = resolve;
            s.onerror = () => {
                s.remove();
                reject(new Error('Script load failed'));
            };
            document.head.append(s);
        });
    }
    async function initialize() {

        if (initPromise) return initPromise;

        initPromise = (async () => {

            if (!window.antClient) {
                if (!window.supabase) await script('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
                if (!window.antClient) await script('supabase-config.js');
            }

            client = window.antClient;
            if (!client) throw new Error('Missing client');

            if (!observed) {
                observed = true;
                client.auth.onAuthStateChange((event, session) => {
                    const next = session?.user?.id || null;
                    if (next !== (user?.id || null)) setTimeout(() => refresh(), 0);
                });
            }

            await refresh();

        })().catch(() => {
            failure = true;
            ready = true;
            initPromise = null;
            paint();
        });

        return initPromise;
    }
    async function refresh() {

        const g = ++generation;
        ready = false;
        failure = false;
        user = null;
        saved = new Set();
        paint();

        try {

            const { data, error } = await client.auth.getSession();
            if (error) throw error;

            if (g !== generation) return;

            const u = data.session?.user || null;
            user = u;

            if (u) {
                const r = await client.from('ant_favorites').select('item_key').eq('user_id', u.id).limit(1000);
                if (r.error) throw r.error;
                if (g !== generation) return;
                saved = new Set(r.data.map(x => x.item_key));
            }

        } catch (_) {
            if (g === generation) failure = true;
        }
        finally {
            if (g === generation) {
                ready = true;
                paint();
            }
        }
    }
    const notice = el('div', 'ant-fav-toast');
    notice.setAttribute('role', 'status');
    notice.hidden = true;
    let timer;
    function tell(text, login = false) {
        if (!notice.isConnected) document.body.append(notice);
        notice.replaceChildren(document.createTextNode(text));
        if (login) {
            const a = el('a', '', 'Přihlásit se');
            a.href = 'ucet.html';
            notice.append(' ', a);
        }
        notice.hidden = false;
        clearTimeout(timer);
        timer = setTimeout(() => notice.hidden = true, 6500);
    }
    function heart(item, compact = false) {
        const b = el('button', 'ant-fav-button' + (compact ? ' compact' : ''));
        b.type = 'button';
        b.dataset.antFavKey = item.key;
        b.addEventListener('click', () => toggle(item));
        paintButton(b);
        return b;
    }
    function paintButton(b) {
        const k = b.dataset.antFavKey;
        const item = byKey.get(k);
        if (!item) return;
        const on = saved.has(k);
        b.textContent = (on ? '♥' : '♡') + (b.classList.contains('compact') ? '' : on ? ' Uloženo' : ' Do oblíbených');
        b.setAttribute('aria-pressed', String(on));
        b.setAttribute('aria-label', (on ? 'Odebrat z oblíbených: ' : 'Přidat do oblíbených: ') + item.title);
        b.title = b.getAttribute('aria-label');
        b.disabled = pending.has(k);
    }
    async function toggle(item) {

        if (!client || !ready || failure) {
            await initialize();
            if (client && failure) await refresh();
        }

        if (failure || !ready) {
            tell('Oblíbené se nepodařilo načíst. Zkus to znovu.');
            return;
        }

        if (!user) {
            tell('Pro uložení položky se nejprve přihlas.', true);
            return;
        }

        if (pending.has(item.key)) return;

        const uid = user.id, g = generation, was = saved.has(item.key);
        pending.add(item.key);
        paint();

        try {

            const table = client.from('ant_favorites');
            const r = was ? await table.delete().eq('user_id', uid).eq('item_key', item.key) : await table.insert({
                user_id: uid,
                item_key: item.key
            });

            if (r.error && !(r.error.code === '23505' && !was)) throw r.error;

            if (g === generation && user?.id === uid) {
                if (was) saved.delete(item.key); else saved.add(item.key);
                tell(was ? 'Odebráno z oblíbených.' : 'Uloženo do oblíbených.');
            }

        } catch (_) {
            tell('Změnu se nepodařilo uložit. Zkus to znovu.');
        }
        finally {
            pending.delete(item.key);
            paint();
        }
    }
    let panel, list, status, count, search, select;
    function makeProfile() {

        const host = document.getElementById('profile-content');
        if (!host || document.getElementById('oblibene')) return;

        panel = el('section', 'account-panel ant-fav-panel');
        panel.id = 'oblibene';
        const h = el('h2', '', 'Mé oblíbené');
        panel.append(h, el('p', 'muted', 'Uložené poklady z Antirōsu na jednom místě.'));

        count = el('p', 'ant-fav-count');
        panel.append(count);

        const controls = el('div', 'ant-fav-controls');
        const a = el('label', '', 'Kategorie');
        select = el('select');
        select.append(new Option('Všechny kategorie', 'all'));
        for (const c of new Set(CATALOG.map(i => i.category))) select.append(new Option(c, c));
        a.append(select);
        const b = el('label', '', 'Hledat');
        search = el('input');
        search.type = 'search';
        search.placeholder = 'Název položky…';
        b.append(search);
        controls.append(a, b);
        panel.append(controls);
        select.addEventListener('change', () => {
            filter = select.value;
            paintProfile();
        });
        search.addEventListener('input', () => {
            query = search.value;
            paintProfile();
        });

        status = el('p', 'muted');
        status.setAttribute('role', 'status');
        list = el('div', 'ant-fav-list');
        panel.append(status, list);
        host.append(panel);
    }
    function paintProfile() {
        if (!panel) return;
        list.replaceChildren();
        count.textContent = ready && !failure && user ? `${saved.size} uložených položek` : '';
        if (!ready) {
            status.textContent = 'Načítání oblíbených…';
            return;
        }
        if (failure) {
            status.textContent = 'Oblíbené se nepodařilo načíst. ';
            const retry = el('button', 'ant-fav-button', 'Zkusit znovu');
            retry.type = 'button';
            retry.onclick = () => client ? refresh() : initialize();
            status.append(retry);
            return;
        }
        if (!user) {
            status.textContent = 'Přihlas se pro zobrazení oblíbených.';
            return;
        }

        const norm = s => s.normalize('NFC').toLocaleLowerCase('cs');
        const q = norm(query.trim());
        const found = [...saved].map(k => byKey.get(k)).filter(Boolean).filter(i => (filter === 'all' || i.category === filter) && norm(window.AntI18n?.search([i.title,i.meaning || '']) || i.title + ' ' + (i.meaning || '')).includes(q)).sort((a, b) => a.category.localeCompare(b.category, 'cs') || a.title.localeCompare(b.title, 'cs'));

        status.textContent = found.length ? '' : saved.size ? 'Žádná položka neodpovídá filtru.' : 'Zatím nemáš žádné oblíbené položky. Prozkoumej svět a přidej si své první srdíčko.';

        for (const i of found) {
            const row = el('div', 'ant-fav-row');
            const body = el('div');
            const a = el('a', '', i.title);
            a.href = i.url;
            body.append(a, el('small', 'muted', i.category + (i.meaning ? ' · ' + i.meaning : '')));
            row.append(body, heart(i, true));
            list.append(row);
        }
        // If older content was removed from the catalogue, allow its owner to remove the saved key.

        if (filter === 'all' && !q) for (const k of saved) {
            if (byKey.has(k)) continue;
            const row = el('div', 'ant-fav-row');
            row.append(el('span', '', 'Nedostupná položka'));
            const b = el('button', 'ant-fav-button', 'Odebrat');
            b.type = 'button';
            b.disabled = pending.has(k);
            b.onclick = () => toggle({ key: k });
            row.append(b);
            list.append(row);
        }
    }
    function paint() {
        document.querySelectorAll('[data-ant-fav-key]').forEach(paintButton);
        paintProfile();
    }
    function attach(target, item, compact = false) {
        if (!target || target.querySelector('[data-ant-fav-key]')) return;
        target.append(heart(item, compact));
    }
    function mount() {

        if (profile) {
            makeProfile();
            return;
        }

        if (page === 'nyvare.html') for (const r of document.querySelectorAll('.word-row')) {
            const name = r.querySelector('td')?.textContent.trim();
            const item = entries.find(x => (x.title === name || window.AntI18n?.t(x.title) === name));
            if (item) {
                r.id = item.anchor;
                attach(r.querySelector('td'), item, true);
            }
        }
        else if (page === 'bestiar.html') for (const r of document.querySelectorAll('.creature-entry')) {
            const item = entries.find(x => x.title === r.querySelector('h3')?.textContent.trim());
            if (item) {
                r.id = item.anchor;
                attach(r, item);
            }
        }
        else if (page === 'vesmir.html') {
            const item = entries[0];
            const h = [...document.querySelectorAll('h3')].find(x => x.textContent.trim() === item.title);
            if (h) {
                h.parentElement.id = item.anchor;
                attach(h.parentElement, item);
            }
        }
        else if (page === 'eshop.html') {

            for (const card of document.querySelectorAll('.shop-product')) {
                const id = card.querySelector('[data-product]')?.dataset.product;
                const item = byKey.get('product:' + id);
                if (item) attach(card.querySelector('.shop-product-bottom'), item, true);
            }

            const h = document.getElementById('productDialogTitle');
            if (h) {
                const id = new URLSearchParams(location.search).get('produkt');
                const name = h.textContent.trim();
                const exact = byKey.get('product:' + id);
                const matches = entries.filter(x => (x.title === name || window.AntI18n?.t(x.title) === name));
                const item = (exact?.title === name || (exact && window.AntI18n?.t(exact.title) === name)) ? exact : matches.length === 1 ? matches[0] : null;
                if (item) attach(h.parentElement, item);
            }

        } else {
            const h = document.querySelector('main h1') || document.querySelector('h1');
            if (h) attach(h.parentElement, entries[0]);
        }
    }
    mount();
    if (page === 'eshop.html') {
        let scheduled = false;
        new MutationObserver(() => {
            if (!scheduled) {
                scheduled = true;
                requestAnimationFrame(() => {
                    scheduled = false;
                    mount();
                });
            }
        }).observe(document.querySelector('main') || document.body, {
            childList: true,
            subtree: true
        });
    }
    if (location.hash.startsWith('#fav-')) {
        const id = location.hash.slice(1);
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'center' }));
    }
    initialize();
})();
