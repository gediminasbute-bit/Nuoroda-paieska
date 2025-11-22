const { addonBuilder } = require("stremio-addon-sdk");

const manifest = {
    id: "tvbro-link-addon",
    version: "1.0.0",
    name: "TV Bro Search Addon",
    description: "Atveria TV Bro su filmo pavadinimu",
    types: ["movie"],
    idPrefixes: ["tt"], // galima palikti IMDb ID prefiksą
};

const builder = new addonBuilder(manifest);

// Stream handler - vienas mygtukas visiems filmams
builder.defineStreamHandler(async ({ type, id, meta }) => {
    // meta.name - filmo tikras pavadinimas
    const movieName = meta && meta.name ? meta.name.replace(/\s+/g, "+") : id;

    return {
        streams: [
            {
                name: "Atidaryti TV Bro",
                description: "Ieškoti filme TV Bro Apps'e",
                url: `https://site.ai/lt/pins?search=${movieName}`
            }
        ]
    };
});

// Paprastas meta handler
builder.defineMetaHandler(async ({ type, id }) => {
    return {
        meta: {
            id,
            type,
            name: id // jei nera tikro pavadinimo, naudoja id
        }
    };
});

module.exports = builder.getInterface();
