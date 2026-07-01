import React from "react"

export type loginFormType = {
    emailId: string,
    setEmailId: React.Dispatch<React.SetStateAction<string>>,
    password: string,
    setPassword: React.Dispatch<React.SetStateAction<string>>,
    loginFun: () => void
    loading: boolean
}