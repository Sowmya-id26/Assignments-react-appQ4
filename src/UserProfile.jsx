import React from "react";
import UserInfo from "./UserInfo";

function UserProfile(props){
    const Name="sowmya";
    const Age="21";


    return(
       <div>
       <h3>User Profile</h3>
       <UserInfo Name={Name} Age={Age}/>

       </div>
    );
}
export default UserProfile;