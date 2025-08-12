import "./ElementBuilder.css";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineEdit } from "react-icons/md";
import { useEffect, useState } from "react";
import { AiOutlineEye } from "react-icons/ai";
import { AiOutlineEyeInvisible } from "react-icons/ai";
import axios from "axios";
import Details from "../Details/Details";
import { NavLink } from "react-router-dom";
function ElementBuilder({ serching, stateFilter }) {
  const [assetList, setAssetList] = useState([]);
  const [erorflag, setErorflag] = useState("");
  const [detailsAsset, setDetailsAsset] = useState({});
  const [marginStates, setMarginStates] = useState({});
  const [assetState, setAssetState] = useState({});
  useEffect(() => {
    axios
      .get("http://localhost:3001/Assets")
      .then((respons) => {
        setAssetList(respons.data);
        const visibilityObj = {};
        respons.data.forEach((item) => {
          visibilityObj[item.id] = false;
        });
        setDetailsAsset(visibilityObj);
        setMarginStates(visibilityObj);
      })
      .catch(() => setErorflag("خطا در دریافت اطلاعات"));
  }, []);
  function getDaysSince(date) {
    if (!date) {
      return 999;
    }
    const givenDate = new Date(date);
    const now = new Date();
    return Math.floor((now - givenDate) / (1000 * 60 * 60 * 24));
  }
  useEffect(() => {
    if (assetList.length > 0) {
      const newStates = {};

      assetList.forEach((asset) => {
        if (!asset.StatePart) {
          newStates[asset.id] = false;
        } else {
          const daysPassed = getDaysSince(asset.createDat);
          newStates[asset.id] = daysPassed <= asset.DateServis;
        }
      });

      setAssetState(newStates);
    }
  }, [assetList]);
  const HandlerstateDetails = (id) => {
    if (!detailsAsset[id]) {
      setMarginStates((prev) => ({ ...prev, [id]: !prev[id] }));
      setDetailsAsset((prev) => ({ ...prev, [id]: !prev[id] }));
    } else {
      setTimeout(() => {
        setMarginStates((prev) => ({ ...prev, [id]: !prev[id] }));
      }, 220);
      setDetailsAsset((prev) => ({ ...prev, [id]: !prev[id] }));
    }
  };
  const HadlerDeletItem = (id) => {
    axios.delete(`http://localhost:3001/Assets/${id}`);
    setAssetList((prevList) => prevList.filter((item) => item.id !== id));
  };
  if (erorflag) {
    return <h1>{erorflag}</h1>;
  }
  let filteredAssets = assetList;
  if (stateFilter[2]) {
    filteredAssets = filteredAssets.filter((obj) => assetState[obj.id] == true);
  } else if (stateFilter[3]) {
    filteredAssets = filteredAssets.filter(
      (obj) => assetState[obj.id] == false
    );
  }
  if (serching) {
    filteredAssets = filteredAssets.filter((obj) =>
      obj.id.startsWith(serching)
    );
  }
  return (
    <div className="container-global">
      {filteredAssets.map((obj) => (
        <>
          <div
            key={obj.id}
            style={{ marginBottom: marginStates[obj.id] ? "0px" : "20px" }}
            className="container-asset"
          >
            <div className="container-info">
              <div className="container-Nmae">
                <p>{obj.PartName}</p>--<p>{obj.id}</p>
                <div
                  onClick={() => HandlerstateDetails(obj.id)}
                  className="details-link"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    marginRight: "10px",
                    marginTop: "-5px",
                  }}
                >
                  {" "}
                  <span>جزییات...</span>
                  {detailsAsset[obj.id] ? (
                    <AiOutlineEye
                      className="icon-see"
                      style={{ marginTop: "5px" }}
                      size={19}
                    />
                  ) : (
                    <AiOutlineEyeInvisible
                      className="icon-notsee"
                      style={{ marginTop: "5px" }}
                      size={19}
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="container-icons">
              <div className="container-Status">
                {assetState[obj.id] ? "فعال" : "غیرفعال"}
              </div>
              <RiDeleteBin6Line
                onClick={() => HadlerDeletItem(obj.id)}
                className="icon-delet"
                size={25}
                style={{
                  position: "relative",
                  left: "-5px",
                  cursor: "pointer",
                }}
              />
              <NavLink className="navlink" to={`/EditAsset/${obj.id}`}>
                <MdOutlineEdit
                  className="icon-edit"
                  size={27}
                  style={{
                    position: "relative",
                    left: "-10px",
                    cursor: "pointer",
                  }}
                />
              </NavLink>
            </div>
          </div>
          <Details
            StatePart={obj.StatePart}
            openAndCloseDetails={detailsAsset[obj.id]}
            DateServis={obj.DateServis}
            createDat={obj.createDat}
          />
        </>
      ))}
    </div>
  );
}
export default ElementBuilder;
