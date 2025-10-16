import { useState } from "react";
import {
	FaUser,
	FaEnvelope,
	FaLock,
	FaEye,
	FaEyeSlash,
	FaGoogle,
	FaFacebookF,
	FaTwitter,
	FaShoppingBag,
	FaArrowRight,
} from "react-icons/fa";
import "./css/Auth.css";
import Navbar from "../components/Navbar/Navbar";
import { useNavigate } from "react-router";
const Auth = () => {
	const [isLogin, setIsLogin] = useState(true);
	const [showPassword, setShowPassword] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
	});
	const [isLoading, setIsLoading] = useState(false);

	const navigate = useNavigate()

	const handleInputChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);
		console.log(formData)
		let responseData;
		if (isLogin) {
			await fetch('http://localhost:4001/login', {
				method: "POST",
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ formData })
			}).then((res) => res.json()).then((data) => responseData = data)

			if (responseData.success) {
				localStorage.setItem('auth-token', responseData.token);
				navigate('/')
			} else {
				alert(responseData.message)
				console.log(responseData)
			}
			setFormData({
				name: "",
				email: "",
				password: "",
			})
		} else {
			await fetch('http://localhost:4001/signUp', {
				method: "POST",
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ formData })
			}).then((res) => res.json()).then((data) => responseData = data)

			if (responseData.success) {
				localStorage.setItem('auth-token', responseData.token);
				navigate('/')
			} else {
				alert(responseData.message)
				console.log(responseData)
			}
			setFormData({
				name: "",
				email: "",
				password: "",
			})
		}
		// Simulate API call
		setTimeout(() => {
			setIsLoading(false);
			console.log("Form submitted:", formData);
		}, 2000);

	};

	const togglePasswordVisibility = () => {
		setShowPassword(!showPassword);
	};

	const switchAuthMode = () => {
		setIsLogin(!isLogin);
		setFormData({ name: "", email: "", password: "" });
	};

	return (
		<>
			<Navbar />
			<div className="auth-container">
				<div className="auth-background">
					<div className="auth-shape shape-1"></div>
					<div className="auth-shape shape-2"></div>
					<div className="auth-shape shape-3"></div>
				</div>

				<div className="auth-content">
					<div className="auth-card">
						<div className="auth-header">
							{/* <div className="brand-logo">
								<FaShoppingBag className="brand-icon" />
								<span className="brand-text">SHOPVIBE</span>
							</div> */}
							<h1 className="auth-title">
								{isLogin ? "Welcome Back!" : "Create Account"}
							</h1>
							<p className="auth-subtitle">
								{isLogin
									? "Sign in to your account to continue shopping"
									: "Join us and start your shopping journey"}
							</p>
						</div>

						<form method="POST" onSubmit={handleSubmit} className="auth-form" >
							{!isLogin && (
								<div className="input-group">
									<div className="input-wrapper">
										<FaUser className="input-icon" />
										<input
											type="text"
											name="name"
											placeholder="Full Name"
											value={formData.name}
											onChange={handleInputChange}
											required={!isLogin}
											className="auth-input"
										/>
									</div>
								</div>
							)}

							<div className="input-group">
								<div className="input-wrapper">
									<FaEnvelope className="input-icon" />
									<input
										type="email"
										name="email"
										placeholder="Email Address"
										value={formData.email}
										onChange={handleInputChange}
										required
										className="auth-input"
									/>
								</div>
							</div>

							<div className="input-group">
								<div className="input-wrapper">
									<FaLock className="input-icon" />
									<input
										type={showPassword ? "text" : "password"}
										name="password"
										placeholder="Password"
										value={formData.password}
										onChange={handleInputChange}
										required
										className="auth-input"
									/>
									<button
										type="button"
										className="password-toggle"
										onClick={togglePasswordVisibility}
									>
										{showPassword ? <FaEyeSlash /> : <FaEye />}
									</button>
								</div>
							</div>

							{isLogin && (
								<div className="auth-options">
									<label className="remember-me">
										<input type="checkbox" />
										<span className="checkmark"></span>
										Remember me
									</label>
									<a href="#" className="forgot-password">
										Forgot Password?
									</a>
								</div>
							)}

							<button
								type="submit"
								className={`auth-submit ${isLoading ? "loading" : ""}`}
								disabled={isLoading}
							>
								{isLoading ? (
									<div className="loading-spinner"></div>
								) : (
									<>
										{isLogin ? "Sign In" : "Create Account"}
										<FaArrowRight className="submit-icon" />
									</>
								)}
							</button>
						</form>

						<div className="auth-divider">
							<span>or continue with</span>
						</div>

						<div className="social-auth">
							<button className="social-btn google">
								<FaGoogle />
								<span>Google</span>
							</button>
							<button className="social-btn facebook">
								<FaFacebookF />
								<span>Facebook</span>
							</button>
							<button className="social-btn twitter">
								<FaTwitter />
								<span>Twitter</span>
							</button>
						</div>

						<div className="auth-switch">
							<p>
								{isLogin
									? "Don't have an account?"
									: "Already have an account?"}
								<button
									type="button"
									className="switch-btn"
									onClick={switchAuthMode}
								>
									{isLogin ? "Sign Up" : "Sign In"}
								</button>
							</p>
						</div>
					</div>
				</div>
			</div >
		</>
	);
};

export default Auth;
