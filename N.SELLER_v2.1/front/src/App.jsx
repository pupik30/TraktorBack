import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';

// Pages
import HomeSell from './pages/HomeSell/HomeSell.jsx';
import HomeBuy from './pages/HomeBuy/HomeBuy.jsx';
import CarList from './pages/CarList/CarList.jsx';
import EditAd from './pages/EditAd/EditAd.jsx';

// Shared Components
import Footer from './components/shared/Footer/Footer.jsx';
import HeadBuy from './components/shared/HeadBuy/HeadBuy.jsx';
import HeadSell from './components/shared/HeadSell/HeadSell.jsx';
import MsgList from './components/shared/MsgList/MsgList.jsx';
import MsgChat from './components/shared/MsgChat/MsgChat.jsx';

// Admin Components
import SellReg from './components/admin/SellReg/SellReg.jsx';
import SellLogin from './components/admin/SellLogin/SellLogin.jsx';
import DashWrap from './components/admin/Dashboard/DashWrap/DashWrap.jsx';
import MyAds from './components/admin/Dashboard/MyAds/MyAds.jsx';
import Pricing from './components/admin/Dashboard/Pricing/Pricing.jsx';
import Profile from './components/admin/Dashboard/Profile/Profile.jsx';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <HeadSell />
                            <HomeSell />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/buy"
                    element={
                        <>
                            <HeadBuy />
                            <HomeBuy />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/cars"
                    element={
                        <>
                            <HeadBuy />
                            <CarList />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/reg"
                    element={
                        <>
                            <HeadSell />
                            <SellReg />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <>
                            <HeadSell />
                            <SellLogin />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/edit"
                    element={
                        <>
                            <HeadSell />
                            <EditAd />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/chat"
                    element={
                        <>
                            <HeadSell />
                            <MsgChat />
                            <Footer />
                        </>
                    }
                />

                <Route path="/dash" element={<DashWrap />}>
                    <Route index element={<MyAds />} />
                    <Route path="msgs" element={<MsgList />} />
                    <Route path="price" element={<Pricing />} />
                    <Route path="prof" element={<Profile />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;