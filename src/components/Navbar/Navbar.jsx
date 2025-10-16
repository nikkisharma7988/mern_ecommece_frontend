import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiX } from "react-icons/fi";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";
import { useGetCartItemsQuery } from "../../store/CartSlice.";
import { LuLogOut } from "react-icons/lu";


const Navbar = () => {
	// The issue is caused by setting state directly in the component body, causing infinite re-renders
	// Move the state update into a useEffect hook to properly handle data changes
	const [isUserSidebarOpen, setIsUserSidebarOpen] = useState(false);
	const [prodsList, setProdsList] = useState(0)
	const toggleUserSidebar = () => {
		setIsUserSidebarOpen(!isUserSidebarOpen);
	};
	const { data, isSuccess } = useGetCartItemsQuery()

	//! it show a error of too many re-renders

	// if (isSuccess) {
	// 	const prodList = data.products.length;
	// 	setProdsList(prodList)
	// 	console.log(prodsList)
	// }

	// console.log(useGetCartItemsQuery())

	//! it doesn't show any eroor 
	// Use useEffect to handle cart data changes
	useEffect(() => {
		if (isSuccess && data?.products) {
			setProdsList(data.products.length)
		}
	}, [isSuccess, data])

	const token = localStorage.getItem("auth-token")
	const navigate = useNavigate()

	const closeSidebar = () => {
		setIsUserSidebarOpen(false);
	};
	const authFunc = () => {
		if (token) {
			localStorage.removeItem("auth-token")
		}
	}

	return (
		<>
			<header className="header">
				<div className="logo">
					<h1>ShopVibe</h1>
				</div>

				<nav className="nav-menu">
					<ul className="nav-links responsiveHeader">
						<li>
							<NavLink
								to="/"
								className={({ isActive }) => (isActive ? "active" : "")}
							>
								Home
							</NavLink>
						</li>
						<li>
							<NavLink
								to="/men"
								className={({ isActive }) => (isActive ? "active" : "")}
							>
								Men
							</NavLink>
						</li>
						<li>
							<NavLink
								to="/women"
								className={({ isActive }) => (isActive ? "active" : "")}
							>
								Women
							</NavLink>
						</li>
						<li>
							<NavLink
								to="/kids"
								className={({ isActive }) => (isActive ? "active" : "")}
							>
								Kids
							</NavLink>
						</li>
					</ul>
				</nav>

				<div className="icon-group">
					<div className="search-wrapper active">
						<div
							className="icon-wrapper"
						// onClick={() => setIsSearchOpen(!isSearchOpen)}
						>
							<FiSearch className="icon" />
						</div>
						<input
							type="text"
							className="search-input"
							placeholder="Search..."
						/>
					</div>
					<div className="icon-wrapper">
						<FiHeart className="icon" />
						<span className="icon-badge">1</span>
					</div>
					<div className="icon-wrapper">
						<Link to="/Cart">
							<FiShoppingBag className="icon" />
							<span className="icon-badge">{prodsList}</span>
						</Link>
					</div>
					<div className="icon-wrapper" onClick={toggleUserSidebar}>
						<FiUser className="icon" />
					</div>
				</div>
			</header>

			{/* User Sidebar */}
			<div className={`user-sidebar ${isUserSidebarOpen ? "open" : ""}`}>
				<div className="sidebar-header">
					<h3>Account</h3>
					<button className="close-btn" onClick={closeSidebar}>
						<FiX />
					</button>
				</div>
				<div className="sidebar-content">
					<div className="user-links">
						{token ? <Link to="/" className="sidebar-link" onClick={() => { closeSidebar(); authFunc() }}><LuLogOut className="link-icon" />LogOut</Link> :
							<Link to="/login" className="sidebar-link" onClick={closeSidebar}>
								<FiUser className="link-icon" />
								Login
							</Link>
						}
						<Link to="/profile" className="sidebar-link" >
							<FiUser className="link-icon" />
							Profile
						</Link>
					</div>
				</div>
			</div >

			{/* Overlay */}
			{
				isUserSidebarOpen && (
					<div className="sidebar-overlay" onClick={closeSidebar}></div>
				)
			}
		</>
	);
};

export default Navbar;
