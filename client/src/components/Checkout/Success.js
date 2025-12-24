import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { saveOrder } from "../../lib/state/actions";
import useAuthentication from "../../lib/hooks/useAuthentication";

const styles = {
  height: "100vh",
  fontSize: 20,
};

function Success({ history }) {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const { handleAuthentication } = useAuthentication(dispatch);

  const dispatchAndSaveOrder = (user) => {
    return new Promise((resolve, reject) => {
      const total = localStorage.getItem('total');
      const order = {
        user,
        items: items.map(item => ({
          id: item.id,
          quantity: item.quantity,
          name: item.name,
          price: item.price
        })),
        total: Number(total)
      };

      const orderSize = JSON.stringify(order).length;
      console.log('Order size:', orderSize, 'bytes');

      if (orderSize > 10 * 1024 * 1024) {
        console.error('Order size exceeds 10MB limit');
        return reject(new Error('Order size exceeds 10MB limit'));
      }

      dispatch(saveOrder(order));
      resolve();
    });
  };

  const clearStorage = () => {
    return new Promise((resolve) => {
      localStorage.removeItem("items");
      resolve();
    });
  };

  const redirectHome = () => {
    return new Promise((resolve) => {
      setTimeout(() => history.push("/"), 4000);
      resolve();
    });
  };

  useEffect(() => {
    (async () => {
      const userProfile = await handleAuthentication();
      try {
        await dispatchAndSaveOrder(userProfile);
        console.log("Order saved successfully");
        await clearStorage();
        await redirectHome();
      } catch (error) {
        console.error("Failed to save order:", error);
      }
      console.log(userProfile);
    })(); // IIFE
  }, []);

  return (
    <div style={styles} className="d-flex justify-content-center align-items-center">
      <div className="alert alert-success mt-3 mb-3">
        <p className="icontext">
          <i className="icon text-success fa fa-thumbs-up"></i>
          Thank you for your order & your payment
        </p>
      </div>
    </div>
  );
}

export default Success;
