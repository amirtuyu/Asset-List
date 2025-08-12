import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useEffect } from "react";
import "./Details.css";
import { Flex, Progress } from "antd";
function Details(props) {
  const [isOpen, setIsOpen] = useState(true);
  const [serviceDate, setServiceDate] = useState("");
  useEffect(() => {
    setIsOpen(props.openAndCloseDetails);
  }, [props.openAndCloseDetails]);
  useEffect(() => {
    const ElapsedTime = (date) => {
      let givenDate = new Date(date);
      let now = new Date();
      let diffMs = now - givenDate;
      let diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      return diffDays;
    };
    let percent =
      ((props.DateServis - ElapsedTime(props.createDat)) / props.DateServis) *
      100;
    setServiceDate(Math.round(percent));
  }, [isOpen]);
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="Text"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          style={{
            overflow: "hidden",
          }}
        >
          <div className="container-details">
            <div className="containerChart">
              <Flex gap="small" wrap>
                <Progress
                  type="circle"
                  percent={props.StatePart?serviceDate:0}
                  strokeColor={{
                    "0%": "#48a9a6",
                    "100%": "#2e7d7a",
                  }}
                  trailColor="#e6e6e6"
                  strokeWidth={10}
                  size={120}
                />
              </Flex>
            </div>
            <div className="containerDesc">
              <p>
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
                استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
                در ستون و سطرآنچنان که لازم است، و برای شرطراحی اساسا مورد
                شرطراحی اساسا مورد شرطراحی اساسا مورد
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export default Details;
