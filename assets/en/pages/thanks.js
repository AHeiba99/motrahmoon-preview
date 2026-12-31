Site.page("Thanks", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Donate"],"self":["Thanks"]}],1,[1,"main",0,0,0,[1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[3,[2,["receipt"],[[1,"p",{"style":"margin: 0 0 14px; font-size: 20px; color: #FFC867; overflow-wrap: anywhere"},null,null,[[0,[["receipt"]]]]]]],3,[1,"p",0,0,0,[1,[1,"a",0,{"href":[["receiptLink"]]},0,[1]]]],1]],3]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[7,[1,"p",0,0,0,[1,[1,"a",0,{"href":[["askLink"]]},0,[1]]]],1]],1]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[5,[1,"div",0,0,0,[1,[1,"label",0,0,0,[1,[1,"select",0,{"value":[["project"]]},{"change":["onProject"]},[[3,["projects"],"p",[[1,"option",{},{"value":[["p","label"]]},null,[[0,[["p","label"]]]]]]]]]]],1,[1,"label",0,0,0,[1,[1,"input",0,{"value":[["name"]]},{"input":["onName"]},[]]]],1]],3,[1,"p",0,0,0,[[0,[["text"]]]]],1,[1,"div",0,0,0,[1,[1,"a",0,{"href":[["shareLink"]]},0,[1]],1,[1,"button",0,0,{"click":["copy"]},[[0,[["copyLabel"]]]]],1]],1,[1,"p",0,0,0,[[0,[["copyNote"]]]]],1]],1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[2,["hasPhoto"],[[1,"img",{"loading":"lazy","decoding":"async","style":"display: block; width: 100%; height: 240px; object-fit: cover"},{"src":[["photo"]],"alt":[["photoAlt"]]},null,[]]]],1,[2,["noPhoto"],[[1,"div",{"style":"height: 240px; background: #003B33; display: flex; align-items: center; justify-content: center"},null,null,[[1,"img",{"loading":"lazy","decoding":"async","width":"398","height":"266","alt":"","style":"width: 150px; height: 104px; object-fit: contain","src":"../assets/img/logo-dove.webp?v=2aa1498b7ea5d1a8"},null,null,[]]]]]],1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[[0,[["project"]]]]],1,[1,"div",0,0,0,[1,[1,"bdi",0,0,0,[[0,[["shown"]]]]]]],3]],1]],1]],1,[1,"div",0,0,0,[[1,"button",0,0,{"click":["saveCard"]},[[0,[["cardLabel"]]]]],[1,"p",0,0,0,[[0,[["cardNote"]]]]]]],1]],1]],1]],3]],1,[4,"Footer",{"self":["Thanks"]}],1]]], function (DCLogic) {
const PROJECTS = [
['Water connection', 'I helped bring water to a home', 'tap.webp?v=fc89134feb4a63c7', 'A volunteer filling a container from a new tap'],
['Water well', 'I helped dig a water well', 'hero-well.webp?v=5c35d0414a3cfefc', 'Water well pump'],
['Roof for a home', 'I helped build a roof for a family’s home', 'roof.webp?v=be7155939578b33f', 'Work on a wooden roof for a home'],
['Food bag', 'I helped pay for a family’s food bag', 'food.webp?v=7ea5a9add5f5d475', 'Contents of a food bag'],
['Winter warmth', 'I gave to the winter warmth campaign', 'blankets.webp?v=e9d5feaabc2cf859', 'Blankets packed for distribution'],
['Building a mosque', 'I helped build a mosque', 'mosque.webp?v=0973276920f3c314', 'Pouring concrete for a mosque'],
['Quran school', 'I helped equip a Quran school', 'benches.webp?v=5b70483256e61c15', 'Wooden seats for a Quran school'],
['Food in Gaza', 'I helped pay for food for people in Gaza', 'rice.webp?v=511da1f600896263', 'Large pots of rice being prepared'],
['Appliances for a bride', 'I helped buy appliances for a bride', '', ''],
['Medical devices', 'I helped provide medical devices for patients', 'nebulizers.webp?v=00960f2dce054752', 'Two breathing devices on a Motrahmoon vest'],
['Surgery', 'I helped pay for surgery', '', ''],
['School campaign', 'I gave to the school campaign', 'school-bags.webp?v=144aec15ba9e6e97', 'School bags on shelves'],
['Zakat', 'I paid my zakat', '', ''],
['Where it is needed most', 'I gave where it is needed most', 'water-connection.webp?v=1b48f2a086441676', 'Two volunteers working on a water pipe']
];
class Component extends DCLogic {
constructor(props) {
super(props);
const choice = DCLogic.take('receipt');
const start = PROJECTS.some((p) => p[0] === choice.project) ? choice.project : 'Where it is needed most';
const amount = DCLogic.carried(choice);
const method = ['Bank transfer', 'InstaPay', 'Vodafone Cash'].includes(choice.method) ? choice.method : '';
this.receipt = amount ? amount.toLocaleString('en-US') + ' EGP · ' + start + (method ? ' · ' + method : '') : '';
const occasion = choice.gift && DCLogic.occasions.includes(choice.occasion) ? choice.occasion : '';
this.selection = { gift: !!occasion, occasion, project: start, amount: amount ? String(amount) : '', calculated: typeof amount === 'bigint', method,
zakat: choice.zakat === true, monthly: choice.monthly === true };
const eligible = ['Zakat', 'Water connection', 'Water well', 'Roof for a home', 'Food bag', 'Medical devices', 'Surgery'].includes(start);
this.intent = (choice.zakat === true ? (eligible ? '\nThis amount is zakat.' : '\nThis amount is zakat, and I would like to agree with you where it goes.') : '') + (choice.monthly === true ? '\nI intend to give every month, God willing.' : '');
if (occasion) this.intent += occasion === 'Charity for someone who has died' ? '\nCharity in memory of (I will send the name).' : '\nGift (' + occasion + ') to (I will send the name).';
this.state = { project: start, name: '', copied: '', card: '' };
}
choice() {
const s = this.selection;
return !this.receipt ? '' : '#' + DCLogic.give(s.project, s.amount, s).split('#')[1];
}
componentDidMount() {
DCLogic.remember('receipt', this.selection);
}
renderVals() {
const s = this.state;
const p = PROJECTS.find((x) => x[0] === s.project) || PROJECTS[0];
const name = DCLogic.person(s.name);
const wa = (t) => 'https://wa.me/201050929665?text=' + DCLogic.encode(t);
const text = p[1] + ' with Motrahmoon Charity Association.\nIf you would like to help too, this is their Facebook page:\nhttps://www.facebook.com/100095272241474' + (name ? '\n' + name : '');
return {
projects: PROJECTS.map((x) => ({ label: x[0] })),
project: p[0], name: s.name, shown: name || 'a well-wisher',
onProject: (e) => this.setState({ project: e.target.value, copied: '', card: '' }),
onName: (e) => this.setState({ name: e.target.value, copied: '', card: '' }),
hasPhoto: !!p[2], noPhoto: !p[2], photo: '../assets/img/' + (p[2] || 'logo-dove.webp?v=2aa1498b7ea5d1a8'), photoAlt: p[3],
text: text,
shareLink: 'https://wa.me/?text=' + DCLogic.encode(text),
copyLabel: s.copied === 'yes' ? 'Copied' : 'Copy the text',
copyNote: s.copied === 'yes' ? 'Text copied. Paste it where you like.' : s.copied === 'no' ? 'We could not copy it. Select the text above and copy it.' : '',
copy: async () => { let r = 'yes'; try { await navigator.clipboard.writeText(text); } catch (e) { r = 'no'; } this.setState({ copied: r }); },
cardLabel: s.card === 'busy' ? 'Preparing the picture…' : 'Save the card as a picture', cardNote: { saved: 'The picture is downloading. You will find it in your downloads.', no: 'We could not save the picture. Take a screenshot instead.' }[s.card] || '',
saveCard: async () => {
if (s.card === 'busy') return;
this.setState({ card: 'busy' });
const done = await DCLogic.card({ logo: '../assets/img/logo-dove.webp?v=2aa1498b7ea5d1a8', photo: p[2] ? '../assets/img/' + p[2] : '', title: p[0], lines: ['With a gift from \u2068' + (name || 'a well-wisher') + '\u2069'] });
if (this.state.card === 'busy') this.setState({ card: done });
},
receipt: this.receipt,
receiptLink: wa('Hello Motrahmoon. I have sent my donation, and this is a picture of the receipt.' + (this.receipt ? '\n' + this.receipt + this.intent : '')),
askLink: wa('Hello Motrahmoon. I have donated and sent the receipt, and I would like to check on my donation.')
};
}
}
return Component;
});
Site.start("Thanks");
