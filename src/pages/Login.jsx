import React from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authThunks";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, token } = useSelector((state) => state.auth);

    React.useEffect(() => {
        if (token) navigate("/dashboard");
    }, [token, navigate]);

    const validationSchema = Yup.object({
        email: Yup.string().email("Invalid email").required("Email is required"),
        password: Yup.string().required("Password is required"),
    });

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
                <Formik
                    initialValues={{ email: "", password: "" }}
                    validationSchema={validationSchema}
                    onSubmit={(values) => dispatch(loginUser(values))}
                >
                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                        <form onSubmit={handleSubmit}>
                            <InputField label="Email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} touched={touched.email} />
                            <InputField label="Password" name="password" type="password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={errors.password} touched={touched.password} />
                            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
                            <Button label={loading ? "Logging in..." : "Login"} disabled={loading} />
                            <p className="text-sm text-center mt-4">
                                Don’t have an account?{" "}
                                <Link to="/register" className="text-blue-600 font-semibold">
                                    Register
                                </Link>
                            </p>
                        </form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default Login;
