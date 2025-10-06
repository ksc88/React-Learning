const parent= React.createElement("div",{id:"parent"},
    
    React.createElement("div",{id:"child"},
        React.createElement("div",{id:"subchild"},"this is a sub child div"),
    React.createElement("p",{id:"paragraph"},"this is a paragraph")))
;
const root =ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);