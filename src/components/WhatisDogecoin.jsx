import React from "react";
import styles from "./Dogecoin.module.css";
import above from "../assets/above.png";

const WhatisDogecoin = () => {
  return (
    <>
      <div className={styles.container}>
        <div
          className={`row justify-content-between  ${styles.whatDogecoinWrapper}`}
        >
          <div className="col-12  col-md-6">
            <h2>What is Dogecoin?</h2>
            <p>
              <span className="d-md-block">
                An open-source peer-to-peer digital currency,
              </span>
              <span className="d-md-block">
                favoured by
                <span style={{ color: "rgb(255 193 7)", fontWeight: "bold" }}>
                  shiba inus worldwide
                </span>
                .
              </span>
            </p>
            <p>
              At its heart, Dogecoin is the accidental crypto movement that
              makes people smile! It is also an opensource peer-to-peer
              cryptocurrency that utilises blockchain technology, a highly
              secure decentralised system of storing information as a public
              ledger that is maintained by a network of computers called nodes.
              More than this, though, is the ethos of Dogecoin, summarised in
              the Dogecoin Manifesto , and its amazing, vibrant community made
              up of friendly folks just like you! Learn more.
            </p>
          </div>
          <div className=" col-12 col-md-6">
            <div>
              <img width="100%" src={above} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default WhatisDogecoin;
