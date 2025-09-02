import {useState} from "react";
import { useNavigate } from "react-router";


export default function Create() {
    const [name, setName] = useState("");
    const [title, setTitle] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState("");

    const navigate = useNavigate();

function handleCancel(){
    // handle cancel
    navigate(-1);
}

function handleSubmit(event) {
    event.preventDefault();
    // handle submit
 
    const newUser = {
        id: Date.now().toString(),
        name: name,
        title: title,
        mail: email,
        image: image
    };

    console.log(newUser);

    const data = localStorage.getItem("users");
    const userData = JSON.parse(data) || [];

    userData.push(newUser);
    localStorage.setItem("users", JSON.stringify(userData));

    navigate("/users");
}



    return (
    <div className="page">
        <div className="container">
        <h1>Create New User</h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor ="name">Name:</label>
            <input type="text" name="name" id="name" placeholder="Enter name" onChange={e => setName(e.target.value)}/>

            <label htmlFor ="title" >Title:</label>
            <input type="text" name="title" id="title" placeholder="Enter title" onChange={e => setTitle(e.target.value)}/>

            <label htmlFor ="mail">Email:</label>
            <input type="email" name="mail" id="mail" placeholder="Enter email" onChange={e => setEmail(e.target.value)}/>

            <label htmlFor ="image-preview">Image URL</label>
            <input type="text" placeholder="Paste image url" onChange={e => setImage(e.target.value)}/>

            <label htmlFor ="image-preview"></label>
            <img
                id="image-preview"
                className="image-preview"
                src= {image ? image :"https://placehold.co/600x400?text=Paste+an+image+URL"}
                alt= "Choose"
                onError={e =>
                    (e.target.src =
                        "https://placehold.co/600x400?text=Error+loading+image")}
                />

                <div className= "btns">
                <button type="button" className="btn-cancel">
                    Cancel
                    </button>
                <button>Create</button>
        </div>
        </form>
        </div>
    </div>
  );
}