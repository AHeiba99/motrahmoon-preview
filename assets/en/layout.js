Site.page("Header", [[1,"header",0,0,0,[1,[1,"div",0,0,0,[3,[2,["wide"],[" ",[1,"nav",{"aria-label":"Main menu","style":"display: flex; gap: 4px; white-space: nowrap"},null,null,[" ",[3,["links"],"l",[" ",[1,"a",{},{"href":[["l","href"]],"aria-current":[["l","current"]],"style":["padding: 10px 14px; text-decoration: none; color: ",["l","color"],"; font-weight: ",["l","weight"],"; border-bottom: 3px solid ",["l","line"]]},null,[[0,[["l","label"]]]]]," "]]," "]]," "]],1,[1,"div",0,0,0,[1,[2,["narrow"],[" ",[2,["fallback"],[[1,"a",{"href":"#site-links","data-menu-fallback":"","aria-label":"Menu","style":"width: 48px; height: 48px; border: 0; border-radius: 10px; background: #E6F0EC; color: #00574B; display: flex; align-items: center; justify-content: center; cursor: pointer"},null,null,[[1,"svg",{"aria-hidden":"true","width":"24","height":"24","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round"},null,null,[[1,"path",{"d":"M4 7h16M4 12h16M4 17h16"},null,null,[]]]]]]]]," ",[2,["interactive"],[[1,"button",{"type":"button","aria-label":"Menu","id":"menu-toggle","style":"width: 48px; height: 48px; border: 0; border-radius: 10px; background: #E6F0EC; color: #00574B; display: flex; align-items: center; justify-content: center; cursor: pointer"},{"aria-expanded":[["open"]],"aria-controls":[["menuId"]]},{"click":["toggle"],"keydown":["closeMenu"]},[[1,"svg",{"aria-hidden":"true","width":"24","height":"24","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round"},null,null,[[1,"path",{"d":"M4 7h16M4 12h16M4 17h16"},null,null,[]]]]]]]]," "]],1,[2,["wide"],[[1,"a",{"lang":"ar","hreflang":"ar","dir":"rtl","style":"color: #00574B; text-decoration: none; font-weight: 500; padding: 10px 12px"},{"href":[["other"]]},null,["العربية"]]]],3]],1,[2,["showMenu"],[" ",[1,"nav",{"id":"mobile-menu","aria-label":"Main menu","style":"width: 100%; display: flex; flex-direction: column; border-top: 1px solid #C9DCD5"},null,{"keydown":["closeMenu"]},[" ",[3,["links"],"l",[" ",[1,"a",{},{"href":[["l","href"]],"aria-current":[["l","current"]],"style":["padding: 12px 4px; text-decoration: none; color: ",["l","color"],"; font-weight: ",["l","weight"],"; border-bottom: 1px solid #E6F0EC"]},null,[[0,[["l","label"]]]]]," "]]," ",[1,"a",{"href":"contact.html","style":"padding: 12px 4px; text-decoration: none; color: #12332D; border-bottom: 1px solid #E6F0EC"},null,null,["Contact us"]]," ",[1,"a",{"lang":"ar","hreflang":"ar","style":"padding: 12px 4px; text-decoration: none; color: #12332D"},{"href":[["other"]]},null,["العربية"]]," "]]," "]],1]],1]]], function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { narrow: typeof matchMedia === 'function' && matchMedia('(max-width: 1140px)').matches, open: false };
}
componentDidMount() {
this.mq = matchMedia('(max-width: 1140px)');
this.onMq = () => this.setState({ narrow: this.mq.matches, open: false });
this.mq.addEventListener('change', this.onMq);
}
componentWillUnmount() { if (this.mq) this.mq.removeEventListener('change', this.onMq); }
renderVals() {
const page = this.props.page ?? 'Main';
const s = this.state;
const links = [['Projects', 'Projects'], ['Field', 'Our work'], ['Ramadan', 'Ramadan'], ['Zakat', 'Zakat'], ['About', 'About us'], ['English', 'From abroad']].map(([k, label]) => {
const on = k === page;
return { label: label, href: k + '.dc.html', current: on ? 'page' : 'false', color: on ? '#00574B' : '#12332D', weight: on ? 600 : 400, line: on ? '#F9A826' : 'transparent' };
});
const self = this.props.self;
return { other: '../' + (!self || self === 'NotFound' || self === 'English' ? 'Main' : self) + '.dc.html', fallback: !!this.props.staticPage, interactive: !this.props.staticPage, links: links, narrow: s.narrow, wide: !s.narrow, open: s.open, showMenu: s.narrow && s.open, menuId: s.open ? 'mobile-menu' : null,
toggle: (e) => this.setState({ open: !s.open }, () => {
if (!s.open && e && e.detail === 0) document.getElementById('mobile-menu')?.querySelector('a')?.focus();
}),
closeMenu: (e) => {
if (s.open && e.key === 'Escape') this.setState({ open: false }, () => document.getElementById('menu-toggle')?.focus());
}
};
}
}
return Component;
});
Site.page("Footer", [[1,"footer",0,0,0,[1,[1,"div",0,0,0,[9,[1,"div",0,0,0,[5,[1,"a",0,{"href":[["other"]]},0,[1]]]],1]],3]]], function (DCLogic) {
class Component extends DCLogic {
renderVals() {
const self = this.props.self;
return { other: '../' + (!self || self === 'NotFound' || self === 'English' ? 'Main' : self) + '.dc.html' };
}
}
return Component;
});
