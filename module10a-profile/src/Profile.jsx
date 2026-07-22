import { useState } from "react";

function Profile(props) {
    const { name, occupation, funFact, novels, profileImage } = props;

    const [showNovels, setShowNovels] = useState(false);

    function toggleNovels() {
        setShowNovels(!showNovels);
    } 

    const writtenNovels = novels.map(novel => <ul><li> {novel} </li></ul>);

    return (
        //here we will add the styling for the user profile.
        <div style={{
            maxWidth: '500px',
            padding: '20px',
            border: '1px solid #ccc',
            borderRadius: '12px',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
            margin: '20px auto',
            backgroundColor: '#f9f9f9',
            boxShadow: '0 3px 15px #831c0ea6'
        }}>
            <img
                src={profileImage}
                alt={name + "'s profile"}
                style={{ width: '150px', height: '150px', 
                borderRadius: '50%', objectFit: 'cover', 
                border: '4px solid #831c0e',
                marginBottom: '5px' }}
            />
            <h2 style={{ color: "#831c0e",  padding: '10px', margin: '0', fontSize: '30px' }}>{name}</h2>
            <p style={{ padding: '5px', margin: '4px 0', fontSize: '20px' }}>{occupation}</p>
            <p style={{padding: '5px', margin: '4px 0', fontSize: '16px' }}>{funFact}</p>
            <button onClick={toggleNovels} style={{
                marginTop: '12px',
                padding: '8px 16px',
                fontSize: '16px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: '#831c0e',
                color: 'white'
            }}>
                {showNovels ? 'Hide Novels' : 'Show Novels'}
            </button>
            
            {showNovels && <p style={{padding: '0.5px', marginTop: '16px', fontSize: '16px' }}>{writtenNovels}</p>}
        </div>
    );
}

export default Profile;