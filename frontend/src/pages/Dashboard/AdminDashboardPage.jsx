import React, {Fragment,Suspense,lazy} from 'react';
import MasterLayout from "../../components/MasterLayout/MasterLayout";
import LazyLoader from "../../components/MasterLayout/LazyLoader";
const AdminDashboard =lazy(() => import('../../components/Dashboard/AdminDashboard'));
function AdminDashboardPage() {
  return (
    <Fragment>
    <MasterLayout>
        <Suspense fallback={<LazyLoader/>}>
           <AdminDashboard/>
        </Suspense>
    </MasterLayout>
</Fragment>
  )
}

export default AdminDashboardPage
