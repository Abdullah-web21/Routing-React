import React, { useEffect, useState } from "react";

function Github() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://api.github.com/users/hiteshchoudhary")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setData(data);
      });
  }, [Github]);

  return (
    <>
      <div className="text-center p-4 text-4xl bg-gray-600 text-white">
        Github Followers : {data.followers}{" "}
      </div>
      <div className="h-120 w-100 ">
        {" "}
        <img src={data.avatar_url} alt="" />
      </div>
    </>
  );
}

export default Github;
