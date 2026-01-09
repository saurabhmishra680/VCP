const defaultMedicines = [
    {"name": "Amala Jam", "type": "Dietary Supplement", "content": "Extract of phyllanthus emblica, terminalia chebula, withaia somnifera,piper longum,tinospora cardifolia"},
    {"name": "Bilwa Jam", "type": "Dietary Supplement", "content": "Extract of aglel maramaolus, jagry"},
    {"name": "Cap Alert", "type": "Dietary Supplement", "content": "Extract of celastrus paniculata"},
    {"name": "Cap Ashwa Plus", "type": "Dietary Supplement", "content": "Extract of withania somnifera,pueraria tuberose,asparagus racemosus,piper longum,tinospora "},
    {"name": "Cap Bacnil", "type": "Dietary Supplement", "content": "Extract of piprer nirgum ,terminalia belerica,tinsofra cardifolia,azardichta indica,terminalia chebula"},
    {"name": "Cap Bocomo", "type": "Dietary Supplement", "content": "Extract of cissus quadrangularis "},
    {"name": "Cap Broncap", "type": "Dietary Supplement", "content": "Extract of piper longum,terminalia chebula"},
    {"name": "Cap Coloflush", "type": "Dietary Supplement", "content": "Extract of terminalia chebula ferula narthex,embalica officinale"},
    {"name": "Cap Gandha", "type": "Dietary Supplement", "content": "Extract of sesamum indicum,glycyrrhiza glabra, cedrus deodara"},
    {"name": "Cap Glycem", "type": "Dietary Supplement", "content": "Extract of curcuma longa,azadirachata indica,glycyrrhiza glabar emblica officinalis"},
    {"name": "Cap Jata", "type": "Dietary Supplement", "content": "Extract of nardostachys jatamansi"},
    {"name": "Cap Jyotismati", "type": "Dietary Supplement", "content": "Extract of cow ghee, acorus calamus,celastrus paniculata, nardostachys jatamani,eclipta alba"},
    {"name": "Cap Kati Anuloman", "type": "Dietary Supplement", "content": "Extract of tinospora cardifolia,tribulus terrestris valeriana wallichii strobilanthes ciliatus"},
    {"name": "Cap kutaj", "type": "Dietary Supplement", "content": "Extract of holarrhena antidysenterica,punica granatum"},
    {"name": "Cap Livina", "type": "Dietary Supplement", "content": "Extract of terminalia chebula tinosporacordifolia phyllanthus amarus"},
    {"name": "Cap Livotone", "type": "Dietary Supplement", "content": "Extract of cassia angustifolia,picrorrhiza kurroa,phyllanthus niruri"},
    {"name": "Cap Livotone", "type": "Dietary Supplement", "content": "Extract of cassia angustifolia,picrorhiza kurroa,phyllanthus"},
    {"name": "Cap Livotone HB", "type": "Dietary Supplement", "content": "Extract of Cyprus rotundus,cyperus scariosus"},
    {"name": "Cap Nilsin", "type": "Dietary Supplement", "content": "Mimose bamboosa ,piper lonagm"},
    {"name": "Cap OP Cap", "type": "Dietary Supplement", "content": "Extract of acrous calamus,emblica officinalis piper longum,terminalia belerica"},
    {"name": "Cap Ossigen", "type": "Dietary Supplement", "content": "Extract of terminalia arjuna,cissus quadrangularis"},
    {"name": "Cap Pentafive", "type": "Dietary Supplement", "content": "Bengalensis, religiosa, recemosus"},
    {"name": "Cap Piloguard", "type": "Dietary Supplement", "content": "Extract of curcuma longa, berberis aristala,plumbago indica"},
    {"name": "Cap Plantacid", "type": "Dietary Supplement", "content": "Emablica offcinale,terminalia chebula"},
    {"name": "Cap Rasavaleha", "type": "Dietary Supplement", "content": "Extract of emlica offcinale,withania somnifera, zingiber officinalis,tribulus terrestris"},
    {"name": "Cap Sedamind", "type": "Dietary Supplement", "content": "Extract of valeriana wallichii, nardostachys jatamansi,accorus calamus"},
    {"name": "Cap Skiwa", "type": "Dietary Supplement", "content": "Extract of terminalia chebula, emblica officinalis"},
    {"name": "Cap Smruti", "type": "Dietary Supplement", "content": "Extract of glycyrrhiza glabra,nardostachys jatamansi,hydrocotyle asiacita,convolvulus pluricaulis)"},
    {"name": "Cap Sucid", "type": "Dietary Supplement", "content": "Extract of tinosfora cardifolia,embalica officinale, terminalia chebula,glycerrhiza glabra"},
    {"name": "Cap Sunari ", "type": "Dietary Supplement", "content": "Extract of terminalia chebula zingiber officinale piper nigrum acorus calamus"},
    {"name": "Cap Tagar", "type": "Dietary Supplement", "content": "Extract of Valeriana waallichii"},
    {"name": "Cap Thyrocare", "type": "Dietary Supplement", "content": "Extract of crataeva religiosa,acacia catchu"},
    {"name": "Cap Vata", "type": "Dietary Supplement", "content": "Extract of mimosa pudica hyoscyamus niger"},
    {"name": "Cap Vatanuron Plus", "type": "Dietary Supplement", "content": "Extract of mimosa pudica,terminalia chebula"},
    {"name": "Cap Vatapy", "type": "Dietary Supplement", "content": "Extract of alpinia galangal, cedrus deodara, ricinus communis, vitex negundo"},
    {"name": "Cap Vatapy", "type": "Dietary Supplement", "content": "Extract of inula racemosus,tinospora cardifolia, vitex negundo"},
    {"name": "Cap Vatapy ", "type": "Dietary Supplement", "content": "Extract of tinospora cardifolia,vitex negundo"},
    {"name": "Cap Zeotone", "type": "Dietary Supplement", "content": "Extract of aegle marmelos,cerdrus deodara,withania somnifera,valeriana wallichii,zizphus jujuba"},
    {"name": "Cap Zulcer", "type": "Dietary Supplement", "content": "Extract of emblica officinalis,picrorrhiza kurroa,tinospora cardiolia,celastrus paniculata"},
    {"name": "Chandan B Kalka", "type": "Dietary Supplement", "content": "Red sandalwood,hydrocotyle asiatica,ecilipta alba"},
    {"name": "Cop Nilsin", "type": "Dietary Supplement", "content": "Mimose bamboosa ,piper lonagm"},
    {"name": "Dashang Lepa", "type": "Dietary Supplement", "content": "Extract of valeriana wallichii,boerhva diffusa, plumbago"},
    {"name": "Drop Drishti", "type": "Eye Drop", "content": "Extract of rose damascena, terminalia belerica"},
    {"name": "Ghrut Triphala", "type": "Dietary Supplement", "content": "Extract of terminali belerica ,emablica officnale,terminalia chebula"},
    {"name": "Oil Mushak", "type": "Dietary Supplement", "content": "Extract of sesamum indicum,tinospora cardifolia,zingiber officinale,boerhaavia diffusa"},
    {"name": "Ointment Neemfex", "type": "Dietary Supplement", "content": "Extract of azadirchta indica, berberis aristata"},
    {"name": "Pwd Avi Mix ", "type": "Dietary Supplement", "content": "Extract of piper longum,piper nirgu,trikatu, terminalia"},
    {"name": "Pwd Hingvadi Mix", "type": "Dietary Supplement", "content": "Extract of piper longum,piper nigrum,cuminum cyminum,zingiber officinale,ferula foetida"},
    {"name": "Pwd Punarnava", "type": "Dietary Supplement", "content": "Extract of boerhaavia diffusa"},
    {"name": "Pwd Shiva", "type": "Dietary Supplement", "content": "Extract of zingiber offcinalis,piper longum piper nigrum, terminalia chebula,ferula asafoetida,rock salt"},
    {"name": "Pwd Sito Mix", "type": "Dietary Supplement", "content": "Extract of mimosa bamboosa, piper longum"},
    {"name": "Pwd Sukha Mix", "type": "Dietary Supplement", "content": "Extract of cassia angustifolia,terminalia chebula,emblica officinale,black salt"},
    {"name": "Pwd Sukhavi", "type": "Dietary Supplement", "content": "Extract of terminalia chebula,emblica officinale,cassia angustifolia,piper longum,zingiber officinale,piper nigrum black salt "},
    {"name": "Pwd Talisadi", "type": "Dietary Supplement", "content": "Extract of abies webbiana ,piper nirgum ,piper longum"},
    {"name": "Pwd Triphala", "type": "Dietary Supplement", "content": "Extract of terminalia chebula,terminalia belerica,emblica officinalis"},
    {"name": "Pwd Vat Shamak", "type": "Dietary Supplement", "content": "Extract of Adathada Vasaka Withania Somniferra"},
    {"name": "Pwd. Bruhan yog", "type": "Dietary Supplement", "content": "Extract of asparagus racemosus,withania somnifera,Tribulus terrestris,zingiber officinale"},
    {"name": "Pwd. Hingra", "type": "Dietary Supplement", "content": "Extract of cuminum cyminum,ferula foetida,zingiber officinale,piper longum, piper nigrum"},
    {"name": "Pwd. Raktachandan", "type": "Dietary Supplement", "content": "Extract of pterocarpus santalinus"},
    {"name": "Pwd. Yashti ", "type": "Dietary Supplement", "content": "Extract of glycyrrhiza glabra"},
    {"name": "Pwd.Arjuna Kalpa", "type": "Dietary Supplement", "content": "Extract of terminalia arjuna,butea frondosa"},
    {"name": "Pwd.Pushtiyog Tea", "type": "Dietary Supplement", "content": "Extract of piper longum, terminaliaarjuna withania somnifera, asparagus racemosus"},
    {"name": "Pwd.Shiva Mix", "type": "Dietary Supplement", "content": "Extract of piper longum,asafetida terminalia chebula, black"},
    {"name": "Pwd.Sukha Mix", "type": "Dietary Supplement", "content": "Extract of cassia angustifolia,terminalia chebula, emblica oficinale,black salt"},
    {"name": "Pwd.Sukhasarak", "type": "Dietary Supplement", "content": "Extract of cassia angustifolia,terminalia chebula,emblica officinale,black salt"},
    {"name": "Raktavardhak", "type": "Dietary Supplement", "content": "Extract of emblica officinalis,terminalia chebula,terminalia belerica,withania somnifera,asparagus racemosus,piper longum"},
    {"name": "Raktavardhak Jam", "type": "Dietary Supplement", "content": "Extract of withania somnifera, sida cardifolia, asparagus racemosus,aegle marmelos"},
    {"name": "Sh Nasya Oil", "type": "Dietary Supplement", "content": "Extract of sesame oil, accorus calamus"},
    {"name": "Shatdhaut Ghee", "type": "Dietary Supplement", "content": "Extract of pure cow ghee"},
    {"name": "Shirodhara Kalka", "type": "Dietary Supplement", "content": "Extract of nardostachys jatamansi, valeriana wallichii, bacopa monnieri"},
    {"name": "Sito Mix", "type": "Dietary Supplement", "content": "Extract mimosa bambosa,terminaliabchebula piper longum,crystallina sugar"},
    {"name": "SU. Bramhi", "type": "Dietary Supplement", "content": "Extract of bacopa monnieri"},
    {"name": "Tab Alleczy", "type": "Dietary Supplement", "content": "Extract of embalia ribes,tinsofera cardifolia,azardichta indica,piper longum"},
    {"name": "Tab Alsarex", "type": "Dietary Supplement", "content": "Extract of cuminum cyminum,emblica officinalis, asparagus racemosus,terminalia chebula"},
    {"name": "Tab Alsarex", "type": "Dietary Supplement", "content": "Extract of cuminum cyminum,asparagus racemosus,glycyrrhiza glabra,nardostachys jatamansi"},
    {"name": "Tab Alsarex ", "type": "Dietary Supplement", "content": "Extract of cuminum cuminum,asparagus racemosus, glycyrrhiza glabra,nardostachys jatamansi"},
    {"name": "Tab Amladi", "type": "Dietary Supplement", "content": "Extract of zingiber officinale,piper longum,piper nigrum,terminalia chebula,terminalia belerica,glycerrhiza glabra"},
    {"name": "Tab Anuloma", "type": "Dietary Supplement", "content": "Extract of Terminalia chebula,cumin seeds, black salt"},
    {"name": "Tab Anuloma", "type": "Dietary Supplement", "content": "Extract of Terminalia chebula,cumin seeds, black salt"},
    {"name": "Tab Anuloma", "type": "Dietary Supplement", "content": "Extract of ptychatis ajawain, cumium cyminum, terminalia chebula"},
    {"name": "Tab Arogya", "type": "Dietary Supplement", "content": "Extract of eclipta alba,terminalia chebula,phyllanthus niruri,picrorrhiza kurrooa"},
    {"name": "Tab Arogya", "type": "Dietary Supplement", "content": "Extract of eclipta alba,terminalia chebula,phyllanthus niruri,picrorrhiza kurrooa"},
    {"name": "Tab Arsha ", "type": "Dietary Supplement", "content": "Extract of aloe barbadensis,terminalia chebula,melia azadirachta"},
    {"name": "Tab Arsha ", "type": "Dietary Supplement", "content": "Extract of aloe barbadensis,terminalia chebula,melia azadirachta"},
    {"name": "Tab Arsha ", "type": "Dietary Supplement", "content": "Extract of aloe barbadensis,terminalia chebula,melia azadirachta"},
    {"name": "Tab Ashotone", "type": "Dietary Supplement", "content": "Extract of terminalia chebula,alpinia galangal,asparagus,triblus terrestris,saraca indica"},
    {"name": "Tab Ashwa", "type": "Dietary Supplement", "content": "Extract of withania somnifera"},
    {"name": "Tab Astiposhak", "type": "Dietary Supplement", "content": "Extract of cissus quandrangularis, terminalia arjuna,litsea sabifera"},
    {"name": "Tab Cardiotone", "type": "Dietary Supplement", "content": "Extract of terminalia chebula,glycyrrhiza glabra, eclipta alba,acorus calamus"},
    {"name": "Tab Energy", "type": "Dietary Supplement", "content": "Ext of terminalia arjuna, withania somnifera, emablica offcinale, agele maramolus"},
    {"name": "Tab Gokshur", "type": "Dietary Supplement", "content": "Extract of trubulus terestris"},
    {"name": "Tab Grahani Kapat Ras", "type": "Dietary Supplement", "content": "Extract of holarrhena antidysenterica"},
    {"name": "Tab Grahini", "type": "Dietary Supplement", "content": "Extract of Holarrhena antidysenterica,berberis aristata,foeniculum vulgare"},
    {"name": "Tab Haridra", "type": "Dietary Supplement", "content": "Extract of curcuma longa"},
    {"name": "Tab Hingvadi", "type": "Dietary Supplement", "content": "Extract of ferula foetida,zingiber officinale,terminalia chebula,black salt"},
    {"name": "Tab Hyponidd", "type": "Dietary Supplement", "content": "Extract of emblica officinalis curcuma longa tinsopora cordifolia"},
    {"name": "Tab Immunocin", "type": "Dietary Supplement", "content": "Extract of tinsfora cardifolia,withania somnifera,ocium sanctum,curcuma longa"},
    {"name": "Tab Jata Plus", "type": "Dietary Supplement", "content": "Extraxt of centella asiatica,withania somnifera,nardostachya jatamansi,convolvulus prostratus"},
    {"name": "Tab K.G", "type": "Dietary Supplement", "content": "Extract of terminalia chebula, emblica officinalis"},
    {"name": "Tab Kaishore Gugulu", "type": "Dietary Supplement", "content": "Extract of comifera mukul"},
    {"name": "Tab Kama", "type": "Dietary Supplement", "content": "Extract of terminalia chebula,kalkhapri"},
    {"name": "Tab kama", "type": "Dietary Supplement", "content": "Extract of terminalia chebula, kalkpari"},
    {"name": "Tab kanchanar", "type": "Dietary Supplement", "content": "Extract of bauhinia variegate"},
    {"name": "Tab Keshvardhini", "type": "Dietary Supplement", "content": "Extract of phyllanthus emblica,eclipta alba,bacopa monnieri,nardostachys jatamansi"},
    {"name": "Tab Krimikuthar", "type": "Dietary Supplement", "content": "Extract of trachyspermum ,emblica ribes,ammi, acorus calamus"},
    {"name": "Tab Kutki", "type": "Dietary Supplement", "content": "Extract of picrrohaza kurrkuoa"},
    {"name": "Tab Leptadin", "type": "Dietary Supplement", "content": "Extract of leptadenia reticulate,bryenia patens"},
    {"name": "Tab Liv 52", "type": "Dietary Supplement", "content": "Extract of Eclipta alba,tinospora cardifolia,berberis aristata,terminalia chebula,terminalia arjuna"},
    {"name": "Tab Livotone", "type": "Dietary Supplement", "content": "Extract of terminalia arjuna,eclipta alba boerhaavia diffusa, tinospora cardifolia,embloca offcinalis"},
    {"name": "Tab Livotone", "type": "Dietary Supplement", "content": "Extract of eclipta alba, tinospora cardifolia ,emblica ribes, terminaliac chebula ,emblica officinalis "},
    {"name": "Tab Madhumeha", "type": "Dietary Supplement", "content": "Extract of emblica officinalis,tinospora cardifolia,curcuma longa"},
    {"name": "Tab Medohar Plus", "type": "Dietary Supplement", "content": "Extract of garcinia indica,terminalia arjuan,inula racemosa,tribulus terrestris"},
    {"name": "Tab Medohar Plus", "type": "Dietary Supplement", "content": "Extract of garcinia indica,terminalia arjuna,inula racemosa,tribuuls terrestris"},
    {"name": "Tab Movon", "type": "Dietary Supplement", "content": "Extract of boerhaavia diffusa,terminalia chebula,tinospora cardifolia"},
    {"name": "Tab Neeri", "type": "Dietary Supplement", "content": "Extract of saxifrage ligalata,crataeva nurvala"},
    {"name": "Tab Neeri", "type": "Dietary Supplement", "content": "Extract of bergenia ligulata,boerhaavia diffusa,butea monosperma,tribulus terrestris"},
    {"name": "Tab O.A", "type": "Dietary Supplement", "content": "Extract of boswellia serrata"},
    {"name": "Tab Ojus Plus", "type": "Dietary Supplement", "content": "Extract of terminalia chebula,zingeber officinale,piper longum,agele marmaolus"},
    {"name": "Tab Ojus Plus", "type": "Dietary Supplement", "content": "Extract of terminalia chebula, zingever officinale, piper longum, pongamia glabra"},
    {"name": "Tab Pachak", "type": "Dietary Supplement", "content": "Extract of Black salt,terminalia chebula,emablica officinale"},
    {"name": "Tab Pittashamak", "type": "Dietary Supplement", "content": "Extract of tinospora cardifolia,glycyrrhiza glabra"},
    {"name": "Tab Pittashamak", "type": "Dietary Supplement", "content": "Extract of terminalia chebula, tinsoforia cardifolia"},
    {"name": "Tab Pittashamak Vati", "type": "Dietary Supplement", "content": "Extract of tinospora cardifolia, glycyrrhiza glabra"},
    {"name": "Tab Pittashekhar Ras", "type": "Dietary Supplement", "content": "Extract of tinospora cardifolia,glycyrrhiza glabra"},
    {"name": "Tab Prosteez", "type": "Dietary Supplement", "content": "Extract of Tinospora cordifolia"},
    {"name": "Tab Raktshodhak", "type": "Dietary Supplement", "content": "Extract of emblica officinale,terminalia belerica,eclipta alba"},
    {"name": "Tab Rasagandha", "type": "Dietary Supplement", "content": "Extract of fagonia Arabica,nardostachys jatamansi"},
    {"name": "Tab Rasagandha ", "type": "Dietary Supplement", "content": "Extract of fagonia Arabica,nardostacyhi jatamanasi"},
    {"name": "Tab Rk", "type": "Dietary Supplement", "content": "Extract of cassia fistula,black rasins"},
    {"name": "Tab RK Fresh", "type": "Dietary Supplement", "content": "Extract of black resinscassia fistula"},
    {"name": "Tab Shallaki Plus", "type": "Dietary Supplement", "content": "Extract of boswellia serrata vitex negundo"},
    {"name": "Tab Shatavari Plus", "type": "Dietary Supplement", "content": "Extract of asparagus racemosus"},
    {"name": "Tab Shiva ", "type": "Dietary Supplement", "content": "Extract of cuminum cyminum,terminalia chebula,piper longum,black salt"},
    {"name": "Tab Su Brahmi", "type": "Dietary Supplement", "content": "Extract of herpesti monniera"},
    {"name": "Tab Su. Bramhi", "type": "Dietary Supplement", "content": "Extract of bacopa monneiri"},
    {"name": "Tab Su.Kalpa", "type": "Dietary Supplement", "content": "Extract of terminalia arjuna,withania somnifera,asparagus racemosus"},
    {"name": "Tab Sunidra", "type": "Dietary Supplement", "content": "Extract of terminalia arjuna,nardostaychi jatamanis, aegle marmelos,valeriana wallichii,withania somnifera"},
    {"name": "Tab sutshekhar", "type": "Dietary Supplement", "content": "Extract of tinsofora cardifoila, erminalia chebula"},
    {"name": "Tab Tagaradi", "type": "Dietary Supplement", "content": "Extract of valeriana wallichii"},
    {"name": "Tab Vatsakadi", "type": "Dietary Supplement", "content": "Extract of vatsakadi ext,picrorrhza kurroa"},
    {"name": "Tab Zandu", "type": "Dietary Supplement", "content": "Extract of terminalia chebula,terminalia belerica,emblica officinalis,curcuma longapiper longum"},
    {"name": "Talisadi Mix ", "type": "Dietary Supplement", "content": "Extract of abies webbiana, piper nirgum, terminalia chebula"},
    {"name": "Tob Pachak", "type": "Dietary Supplement", "content": "Terminalia chebula, black salt,piper longam"},
    {"name": "Udhvartan Kalka", "type": "Dietary Supplement", "content": "Extract of azadirchta indica,curcum longa,berberis aristata"},
    {"name": "Urtiplex Lotion", "type": "Dietary Supplement", "content": "Extract of Aloe barbadensis gel oil of brassica campestris oil tagetes erecta"},
    {"name": "Vanari Kalpa", "type": "Dietary Supplement", "content": "Extract of mucuna pruriens"},
    {"name": "Vatashamak Kalka", "type": "Dietary Supplement", "content": "Extract of bacopa monnieri,nardostachys jatamansi,eclipta alba"}
];

let medicines = defaultMedicines.slice();

const searchInput = document.getElementById('searchInput');
const suggestionsList = document.getElementById('suggestions');
const medicineInfo = document.getElementById('medicineInfo');
const typeElem = document.getElementById('type');
const contentElem = document.getElementById('content');
const doseInput = document.getElementById('doseInput');
const unitsInput = document.getElementById('unitsInput');
const lotInput = document.getElementById('lotInput');
const mfgDateInput = document.getElementById('mfgDateInput');


const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');

let selectedMedicine = null;

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    suggestionsList.innerHTML = '';
    suggestionsList.style.display = 'none';

    if (query) {
        const filtered = medicines.filter(med => (med.name || '').toLowerCase().includes(query));
        if (filtered.length > 0) {
            suggestionsList.style.display = 'block';
            filtered.forEach(med => {
                const li = document.createElement('li');
                li.textContent = med.name;
                li.addEventListener('click', () => selectMedicine(med));
                suggestionsList.appendChild(li);
            });
        }
    }
});

function selectMedicine(med) {
    selectedMedicine = med;
    searchInput.value = med.name;
    suggestionsList.innerHTML = '';
    suggestionsList.style.display = 'none';
    typeElem.textContent = `Type: ${med.type}`;
    contentElem.textContent = `Content: ${med.content}`;
    doseInput.value = 'As Directed';
    unitsInput.value = '1 Pack of';
    lotInput.value = '';
    medicineInfo.classList.remove('hidden');
}

// Handle file uploads (Excel/CSV) and populate `medicines` array
if (fileInput) {
    fileInput.addEventListener('change', handleFileUpload);
}

function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
        try {
            const data = new Uint8Array(ev.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheet];
            const raw = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

            // Normalize keys and map to {name, type, content}
            const parsedCandidates = raw.map(row => {
                const normalized = {};
                Object.keys(row).forEach(k => {
                    normalized[k.toLowerCase().trim()] = row[k];
                });
                const name = normalized['name'] || normalized['medicine'] || normalized['medicines'] || normalized['medicine name'] || normalized['product'] || normalized['product name'] || normalized['item'] || '';
                const type = normalized['type'] || normalized['category'] || '';
                const content = normalized['content'] || normalized['ingredients'] || normalized['composition'] || '';
                return { name: String(name), type: String(type), content: String(content) };
            }).filter(x => x.name && x.name.trim() !== '');

            let parsed = parsedCandidates;

            // Fallback: if nothing parsed, try to detect a header that contains 'medic' (e.g. 'Medicines')
            if (parsed.length === 0 && raw.length > 0) {
                const firstRowKeys = Object.keys(raw[0] || {});
                const nameKey = firstRowKeys.find(k => k && k.toString().toLowerCase().includes('medic'));
                if (nameKey) {
                    const contentKey = firstRowKeys.find(k => k && k.toString().toLowerCase().includes('content'));
                    parsed = raw.map(row => {
                        const nameVal = row[nameKey] || '';
                        const contentVal = contentKey ? row[contentKey] : '';
                        return { name: String(nameVal), type: '', content: String(contentVal) };
                    }).filter(x => x.name && x.name.trim() !== '');
                }
            }

            if (parsed.length > 0) {
                medicines = parsed;
                fileInfo.textContent = `Loaded ${medicines.length} medicines from ${file.name}`;
            } else {
                fileInfo.textContent = `No valid medicine rows found in ${file.name}. Keeping default list.`;
                console.warn('Parsed rows (for debugging):', raw.slice(0,5));
            }
            // reset search UI
            searchInput.value = '';
            suggestionsList.innerHTML = '';
            medicineInfo.classList.add('hidden');
        } catch (err) {
            console.error('Error reading file', err);
            alert('Failed to parse file. Make sure it is a valid Excel or CSV with headers (Name, Type, Content).');
        }
    };
    // read as arraybuffer so XLSX can parse it
    reader.readAsArrayBuffer(file);
}
const savedMedicinesDiv = document.getElementById('savedMedicines');
const addMedicineBtn = document.getElementById('addMedicineBtn');
const printBtn = document.getElementById('printBtn');

let savedMedicines = [];

addMedicineBtn.addEventListener('click', () => {
    if (!selectedMedicine) {
        alert('Select a medicine first');
        return;
    }

    if (savedMedicines.length >= 6) {
        alert('You can add only 6 medicines');
        return;
    }

    savedMedicines.push({
        name: selectedMedicine.name,
        content: selectedMedicine.content,
        dose: doseInput.value,
        units: unitsInput.value,
        lot: lotInput.value,
        date: mfgDateInput.value
    });

    renderSavedMedicines();
});

function renderSavedMedicines() {
    savedMedicinesDiv.innerHTML = '';

    savedMedicines.forEach((med, index) => {
        const div = document.createElement('div');
        div.className = 'label-card';

        div.innerHTML = `
            <div class="label-title">${med.name}</div>
            <div class="label-subtitle">For External Use</div>

            <div class="label-content">
                <strong>Extract of:</strong> ${med.content}
            </div>

            <table class="label-table">
                <tr><td><strong>Dose</strong></td><td>${med.dose}</td></tr>
                <tr><td><strong>Units</strong></td><td>${med.units}</td></tr>
                <tr><td><strong>Lot Number</strong></td><td>${med.lot}</td></tr>
                <tr><td><strong>Date of Manufacture</strong></td><td>${med.date}</td></tr>
            </table>

            <div class="label-actions">
                <button onclick="editMedicine(${index})">Edit</button>
                <button onclick="removeMedicine(${index})">Remove</button>
            </div>
        `;

        savedMedicinesDiv.appendChild(div);
    });
}

function removeMedicine(index) {
    savedMedicines.splice(index, 1);
    renderSavedMedicines();
}

function editMedicine(index) {
    const med = savedMedicines[index];

    searchInput.value = med.name;
    doseInput.value = med.dose;
    unitsInput.value = med.units;
    lotInput.value = med.lot;

    savedMedicines.splice(index, 1);
    renderSavedMedicines();
}

printBtn.addEventListener('click', () => {
    if (savedMedicines.length === 0) {
        alert('Add at least one medicine');
        return;
    }
    preparePrintPage();
    window.print();
});
function preparePrintPage() {
    const printPage = document.getElementById('printPage');
    printPage.innerHTML = '';

    savedMedicines.forEach(med => {
        const div = document.createElement('div');
        div.className = 'label-card';

        div.innerHTML = `
            <div class="label-title">${med.name}</div>
            <div class="label-subtitle">For External Use</div>

            <div class="label-content">
                <strong>Extract of:</strong> ${med.content}
            </div>

            <table class="label-table">
                <tr><td><strong>Dose</strong></td><td>${med.dose}</td></tr>
                <tr><td><strong>Units</strong></td><td>${med.units}</td></tr>
                <tr><td><strong>Lot No.</strong></td><td>${med.lot}</td></tr>
                <tr><td><strong>Date of Manufacture</strong></td><td>${med.date}</td></tr>
            </table>
        `;

        printPage.appendChild(div);
    });
}
