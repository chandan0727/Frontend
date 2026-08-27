import React from 'react'

export const Prop = (rohit) => {
    return (
        <div className='parent'>
            <div className='greet'>
                <img src='https://images.unsplash.com/photo-1778244305115-4dd2bf7c8e86?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' alt=''/>
                <h2>{rohit.user},{rohit.age}</h2>
                <p>This card to greet someone</p>
                <button>View Profile</button>
            </div>
        </div>
    )
}

export default Prop;
