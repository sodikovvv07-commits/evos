import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./COMPONENTS/Header"; 
import Hero from "./COMPONENTS/Hero";
import Menu from "./COMPONENTS/Menu";
import Hits from "./COMPONENTS/Hits";
import Products from "./COMPONENTS/Products";
import WhyEvos from "./COMPONENTS/WhyEvos";
import AppPromo from "./COMPONENTS/AppPromo";
import { Fililar } from "./COMPONENTS/Filalar"; 
import { TableService } from "./COMPONENTS/TableService";
import { Vakansiyalar } from "./COMPONENTS/Vakansiyalar";
import SignUp from "./auth/Signup";
import { useStore } from "./COMPONENTS/zustand";
import { AppProvider } from "./Context";

export default function App() {
  const isLogin = useStore((state) => state.isLogin);

  return (
    <AppProvider>
      <Routes>
        {! isLogin ? (
          <Route path="/" element={<SignUp />} />
        ) : (
          <Route path="/*" element={
            <>
              <Header />
              <Routes>
                <Route path="/" element={
                  <>
                    <Hero />
                    <Menu />
                    <Hits />
                    <Products />
                    <WhyEvos />
                    <AppPromo />
                  </>
                } />
                <Route path="/filialar" element={<Fililar />} />
                <Route path="/tableservice" element={<TableService />} />
                <Route path="/vakansiyalar" element={<Vakansiyalar />} />
              </Routes>
            </>
          } />
        )}
      </Routes>
    </AppProvider>
  );
}