import React from 'react'
import { Outlet } from 'react-router-dom'

import Topbar from '../../layout/Topbar'
import Footer from '../../layout/Footer'
import Sidebar from '../../layout/Sidebar'

const PurchaseMaster = () => {
    return (
        <>
            <Sidebar/>
            <div className="content">
                <Topbar />
                <Outlet />
                <Footer />
            </div>
        </>
    )
}

export default PurchaseMaster