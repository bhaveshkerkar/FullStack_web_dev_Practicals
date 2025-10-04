import React from "react";

function UserCard(props) {
  return (
    <div className="card">
      <h2>Name: {props.userData.name}</h2>
      <p>Age: {props.userData.age}</p>
      <p>Course: {props.userData.course}</p>
    </div>
  );
}

export default UserCard;
