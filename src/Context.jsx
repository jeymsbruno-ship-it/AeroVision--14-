import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const MyContext = createContext();

export const MyProvider = ({ children }) => {
  const [isBurger, setIsBurger] = useState(false);

  const switchBurger = () => setIsBurger((prev) => !prev);

  const [isAdmin, setIsAdmin] = useState(() => {
    const storedValue = sessionStorage.getItem("isAdmin");
    return storedValue ? JSON.parse(storedValue) : false;
  });

  useEffect(() => {
    sessionStorage.setItem("isAdmin", JSON.stringify(isAdmin));
  }, [isAdmin]);

  const openAdmin = () => setIsAdmin(true);
  const closeAdmin = () => setIsAdmin(false);

  const urlServer = "http://localhost:3000/categoriesData/";

  const [categoriesData, setCategoriesData] = useState([]);

  const getCategoriesData = async () => {
    try {
      const response = await axios.get(urlServer);
      if (!response.status)
        throw new Error("Status server categoriesData is not ok");
      setCategoriesData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteCategoriesData = async (id) => {
    try {
      await axios.delete(urlServer + id);
      getCategoriesData();
    } catch (error) {
      console.log(error);
    }
  };

  const createCategoriesData = async (newUser) => {
    try {
      await axios.post(urlServer, newUser);
    } catch (error) {
      console.log(error);
    }
  };

  const changeCategoriesData = async (changeUser, id) => {
    try {
      await axios.put(urlServer + id, changeUser);
    } catch (error) {
      console.log(error);
    }
  };

  const [categoriesDataId, setCategoriesDataId] = useState({});

  const getCategoriesDataById = async (id) => {
    try {
      const response = await axios.get(urlServer + id);
      if (!response.status)
        throw new Error("Status server categoriesData is not ok");
      setCategoriesDataId(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const value = {
    isBurger,
    switchBurger,
    isAdmin,
    openAdmin,
    closeAdmin,
    categoriesData,
    getCategoriesData,
    deleteCategoriesData,
    createCategoriesData,
    changeCategoriesData,
    categoriesDataId,
    getCategoriesDataById,
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};
