    //    <div id='parent'>
    //         <div id="child">
    //             <h1>I am H1 Tag</h1>
    //             <h2>i amm h2 tag</h2>
    //         </div>
    //         <div id="child">
    //             <h1>I am H1 Tag</h1>
    //             <h2>i amm h2 tag</h2>
    //         </div>
    //     </div> 
        
        
        
       
        
        const parent = React.createElement(
            'div',
            {id:'parent'},
            [React.createElement(
                'div' ,{id:"child"},
                [React.createElement('h1',{},"iam h1 tag"),
                 React.createElement('h2',{},"iam h2 tag"),
                 React.createElement('h3',{},"iam h3 tag"),

                ]
            ),React.createElement(
                'div' ,{id:"child"},
                [React.createElement('h1',{},"iam h1 tag"),
                 React.createElement('h2',{},"iam h2 tag"),
                 React.createElement('h3',{},"iam h3 tag"),

                ]
            )]
    
        );
            console.log(parent);
        const root = ReactDOM.createRoot(document.getElementById('root'));

        root.render(parent);