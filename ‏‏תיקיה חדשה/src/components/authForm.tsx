import React from 'react';
import { useForm, type FieldErrors } from "react-hook-form";
import type { LoginFormData, RegisterFormData } from "../components/interfaces";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { Send } from "@mui/icons-material";
import { Link } from "react-router";

interface AuthFormProps {
    type: "login" | "register";
    onSubmit: (data: LoginFormData | RegisterFormData) => void;
}

const AuthForm: React.FunctionComponent<AuthFormProps> = ({ type, onSubmit }) => {

    const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData | RegisterFormData>({ mode: "onSubmit" });

    return (<>
        <div>
            {
                type == "login" ?
                    <div>
                        <p style={{ color: "red" }}>
                            Not registered yet?
                            Register now!
                        </p>
                        <Link to="/register">Register</Link>
                    </div> :
                    <div>
                        <p style={{ color: "red" }}>
                            Already have an account?
                            Log in now
                        </p>
                        <Link to="/login">Login</Link>
                    </div>
            }

            <form onSubmit={handleSubmit(onSubmit)}>

                {type == "register" && <TextField
                    label="name"
                    variant="outlined"
                    type="text"
                    fullWidth
                    {...register("name", {
                        required: "Name is required"
                    })}
                    error={!!(errors as FieldErrors<RegisterFormData>).name}
                    helperText={(errors as FieldErrors<RegisterFormData>).name?.message}
                    margin="normal"
                />}

                <TextField
                    label="email"
                    variant="outlined"
                    type="email"
                    fullWidth
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                            message: "Invalid email address"
                        }
                    })}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    margin="normal"
                />

                <TextField
                    label="password"
                    variant="outlined"
                    type="password"
                    fullWidth
                    {...register("password", {
                        required: "Password is required",
                        minLength: { value: 4, message: "Password must be at least 4 characters" }
                    })}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    margin="normal"
                />

                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    endIcon={<Send />}
                    sx={{
                        borderRadius: 3,
                        py: 1.5,
                        textTransform: 'none',
                        fontWeight: 'bold',
                        fontSize: '1.1rem'
                    }}>
                    {type === "login" ? "Login" : "Register"}
                </Button>

            </form>
        </div>
    </>);
}

export default AuthForm;