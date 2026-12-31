Site.page("Contact", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Contact"],"self":["Contact"]}],1,[1,"main",0,0,0,[1,[1,"div",0,0,0,[7,[1,"div",0,0,0,[1,[1,"section",0,0,0,[3,[1,"label",0,0,0,[1,[1,"input",0,{"value":[["name"]]},{"input":["onName"]},[]]]],1,[1,"label",0,0,0,[1,[1,"select",0,{"value":[["topic"]]},{"change":["onTopic"]},[7]]]],1,[1,"label",0,0,0,[1,[1,"textarea",0,{"value":[["message"]]},{"input":["onMessage"]},[]]]],1,[1,"a",0,{"href":[["waLink"]]},0,[1]],3]],3]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[7,[1,"a",0,{"href":[["verifyLink"]]},0,[1]],1]],3]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[5,[1,"a",0,{"href":[["helpLink"]]},0,[1]],1]],3]],1]],3]],1,[4,"Footer",{"self":["Contact"]}],1]]], function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { name: '', topic: 'Question about a donation', message: '' };
}
renderVals() {
const s = this.state;
const wa = (text) => 'https://wa.me/201050929665?text=' + DCLogic.encode(text);
const name = s.name.trim();
const body = s.message.trim();
let msg = 'Hello Motrahmoon' + (name ? ', I am ' + name : '') + '.\nTopic: ' + s.topic;
if (body) msg += '\n' + body;
return {
name: s.name, topic: s.topic, message: s.message,
onName: (e) => this.setState({ name: e.target.value }),
onTopic: (e) => this.setState({ topic: e.target.value }),
onMessage: (e) => this.setState({ message: e.target.value }),
waLink: wa(msg),
verifyLink: wa('Hello Motrahmoon. I would like to check payment details before I pay.\nThe number I was given: '),
helpLink: wa('Hello Motrahmoon. I would like to ask for help.\nName and contact number: \nGovernorate and district: \nKind of help: \nDescription: ')
};
}
}
return Component;
});
Site.start("Contact");
