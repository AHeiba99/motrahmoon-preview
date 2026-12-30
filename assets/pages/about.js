Site.page("About", [[1,"div",0,0,0,[1,[4,"Header",{"page":["About"]}],1,[1,"main",0,0,0,[3,[1,"section",0,0,0,[1,[1,"div",0,0,0,[7,[1,"div",0,0,0,[3,[1,"div",0,0,0,[1,[1,"a",0,0,{"click":["giveWater"]},[1]]]],1]],3]],1]],7]],1,[4,"Footer",{}],1]]], function (DCLogic) {
class Component extends DCLogic {
renderVals() {
return { giveWater: () => { try { sessionStorage.setItem('project', 'وصلة مياه'); } catch (e) {} } };
}
}
return Component;
});
Site.start("About");
