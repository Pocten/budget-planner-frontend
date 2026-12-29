import {Route, Routes, useLocation} from "react-router";
import {SignIn} from "../public/login/SignIn";
import {Register} from "../public/Register";
import EditProfile from "../public/EditProfile";
import AcceptInvite from "../public/AcceptInvite";
import Dashboard from "../dashboards/Dashboard";
import ListDashboards from "../dashboards/ListDashboards";
import Categories from "../dashboards/Categories";
import Budgets from "../dashboards/Budgets";
import FinancialGoals from "../dashboards/FinancialGoals"
import UsersAccess from "../dashboards/UsersAccess";
import {PENDING_INVITE} from "../../const/session";

/** Remember the invite, ask to sign in, come back to it afterwards. */
const SignInForInvite = () => {
    sessionStorage.setItem(PENDING_INVITE, useLocation().pathname);
    return <SignIn/>;
};

export const routesBeforeLogin = () => {
    return <Routes>
        <Route path={"/register"} element={<Register/>}/>
        <Route path={"/invite/:dashboardId/:link"} element={<SignInForInvite/>}/>
        <Route path={"*"} element={<SignIn/>}/>
    </Routes>;
}

export const routesAfterLogin = () => {
    return <Routes>
        <Route path={"*"} element={<ListDashboards/>}/>
        <Route path={"/profile"} element={<EditProfile/>}/>
        <Route path={"/edit-profile"} element={<EditProfile/>}/>
        <Route path={"/dashboards"} element={<ListDashboards/>}/>
        <Route path="/invite/:dashboardId/:link" element={<AcceptInvite />} />
        <Route path="/dashboard/:dashboardId" element={<Dashboard />} />
        <Route path="/dashboard/:dashboardId/categories" element={<Categories />} />
        <Route path="/dashboard/:dashboardId/my-budgets" element={<Budgets />} />
        <Route path="/dashboard/:dashboardId/my-financial-goals" element={<FinancialGoals />} />
        <Route path="/dashboard/:dashboardId/users-access" element={<UsersAccess />} />
    </Routes>;
}
