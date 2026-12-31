Site.page("Volunteer", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Volunteer"],"self":["Volunteer"]}],1,[1,"main",0,0,0,[7,[1,"section",0,0,0,[1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[1,"label",0,0,0,[1,[1,"input",0,{"value":[["name"]]},{"input":["onName"]},[]]]],1,[1,"label",0,0,0,[1,[1,"select",0,{"value":[["gov"]]},{"change":["onGov"]},[1,[3,["govs"],"g",[[1,"option",{},{"value":[["g","label"]]},null,[[0,[["g","label"]]]]]]]]]]],1]],1,[1,"div",0,0,0,[5,[1,"div",0,0,0,[1,[3,["areas"],"a",[" ",[1,"button",{"type":"button"},{"aria-pressed":[["a","on"]],"style":["min-height: 48px; padding: 8px 18px; border-radius: 10px; border: 2px solid ",["a","line"],"; background: ",["a","fill"],"; color: #12332D; font-size: 16px; cursor: pointer"]},{"click":["a","pick"]},[[0,[["a","label"]]]]]," "]],1]],1]],1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[1,[3,["days"],"d",[" ",[1,"button",{"type":"button"},{"aria-pressed":[["d","on"]],"style":["min-height: 48px; padding: 8px 16px; border-radius: 10px; border: 2px solid ",["d","line"],"; background: ",["d","fill"],"; color: #12332D; font-size: 16px; cursor: pointer"]},{"click":["d","pick"]},[[0,[["d","label"]]]]]," "]],1]],1]],1,[1,"div",0,0,0,[1,[1,"a",0,{"href":[["waLink"]]},0,[1]],3]],1]],1]],1]],1]],1,[4,"Footer",{"self":["Volunteer"]}],1]]], function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { name: '', gov: '', areas: ['Field work'], days: [] };
}
renderVals() {
const s = this.state;
const look = (on) => ({ on: on, line: on ? '#00574B' : '#7C9A92', fill: on ? '#D5E6E0' : '#FFFFFF' });
const toggles = (key, all) => all.map((label) => ({
label: label,
...look(s[key].includes(label)),
pick: () => this.setState((p) => ({ [key]: p[key].includes(label) ? p[key].filter((x) => x !== label) : all.filter((x) => x === label || p[key].includes(x)) }))
}));
const areas = toggles('areas', ['Field work', 'Kitchen and packing', 'Medical help', 'Photos and video', 'Coordination and contact']);
const days = toggles('days', ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']);
const govs = ['Alexandria', 'Beheira', 'Cairo', 'Giza', 'Qalyubia', 'Gharbia', 'Menoufia', 'Kafr El-Sheikh', 'Dakahlia', 'Sharqia', 'Damietta', 'Port Said', 'Ismailia', 'Suez', 'North Sinai', 'South Sinai', 'Matrouh', 'Fayoum', 'Beni Suef', 'Minya', 'Asyut', 'Sohag', 'Qena', 'Luxor', 'Aswan', 'Red Sea', 'New Valley'].map((g) => ({ label: g }));
const lines = ['Hello Motrahmoon. I would like to volunteer with you.'];
if (s.name.trim()) lines.push('Name: ' + s.name.trim());
if (s.gov) lines.push('Governorate: ' + s.gov);
if (s.areas.length) lines.push('Type of help: ' + s.areas.join(', '));
if (s.days.length) lines.push('Days that suit me: ' + s.days.join(', '));
return {
name: s.name, gov: s.gov, govs: govs, areas: areas, days: days,
onName: (e) => this.setState({ name: e.target.value }), onGov: (e) => this.setState({ gov: e.target.value }),
waLink: 'https://wa.me/201050929665?text=' + DCLogic.encode(lines.join('\n'))
};
}
}
return Component;
});
Site.start("Volunteer");
