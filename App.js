// const heading = React.createElement(
//     'h1', // 
//     { id: 'heading', xyz: 'abc' },    //attributes
//     'Hello World using React'    //children , if multiple children are there use array in third argument 
// );

/* 
    make 
    <div id="parent">
        <div id="child">
                <h1> hello from H1 tag </h1>        
        </div>
    </div>
*/

const divParent = React.createElement
        (   
            'div',
            {id:'parent'},
            [ 
                React.createElement('div',{id:'child'},

                        [   
                            React.createElement('h1',{},'Hello from h1 tag'),
                            React.createElement('h2',{},'Hello i am an  h2 tag') 
                        ]
                    )     
                ,
                React.createElement('div',{id:'child'},

                        [   
                            React.createElement('h1',{},'Hello from h1 tag'),
                            React.createElement('h2',{},'Hello i am an  h2 tag') 
                        ]

                )
            ]
        )

console.log(divParent); // this will return reactElement / Javascript Object 

const root = ReactDOM.createRoot(document.getElementById('root')); // creating root element , in which every react 
                                                                    // element will be rendered

root.render(divParent); // will now take react element/jsobject and renders into root in HTML code





