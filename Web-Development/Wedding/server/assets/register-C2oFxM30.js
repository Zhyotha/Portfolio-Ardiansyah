import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { t as Lock } from "./lock-W0FObhus.js";
import { t as Mail } from "./mail-BQGAbJDU.js";
import { r as createLucideIcon } from "./dist-Dpbge4kY.js";
import { n as require_jsx_runtime, r as require_react } from "./react-dom-Cq5Qccye.js";
import { a as base44, i as safeReturnTo, s as toast } from "./router-qtu1obe7.js";
import { a as SubmitButton, i as OrDivider, n as AuthLink, o as AuthLayout, r as GoogleButton, t as AuthError } from "./parts-keQMnEKd.js";
import { d as InputOTPGroup, f as InputOTPSlot, o as MfaScreen, t as MfaFlow, u as InputOTP } from "./MfaFlow-DJ_bxPfi.js";
import { n as Input, t as Label } from "./label-yAbbGKup.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserPlus = createLucideIcon("UserPlus", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["line", {
		x1: "19",
		x2: "19",
		y1: "8",
		y2: "14",
		key: "1bvyxn"
	}],
	["line", {
		x1: "22",
		x2: "16",
		y1: "11",
		y2: "11",
		key: "1shjgl"
	}]
]);
// src/components/auth/RegisterPage.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var isAlreadyVerified = (err) => err?.status === 400 && /already verified/i.test(err?.message ?? "");
/**
* The /register page: register → OTP → verifyOtp → setToken. Registration alone
* does not sign the user in (the account is unverified), so the code step is never
* skipped and loginViaEmailPassword is never called right after register.
*/
function RegisterPage() {
	const returnTo = safeReturnTo();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [otpCode, setOtpCode] = (0, import_react.useState)("");
	const [step, setStep] = (0, import_react.useState)("form");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [mfaChallenge, setMfaChallenge] = (0, import_react.useState)(null);
	async function register(e) {
		e.preventDefault();
		setError("");
		if (password !== confirm) {
			setError("Passwords do not match");
			return;
		}
		setBusy(true);
		try {
			await base44.auth.register({
				email,
				password
			});
			setStep("otp");
		} catch (err) {
			setError(err.message || "Registration failed");
		} finally {
			setBusy(false);
		}
	}
	async function verify(e) {
		e.preventDefault();
		setError("");
		setBusy(true);
		try {
			const result = await base44.auth.verifyOtp({
				email,
				otpCode
			});
			if (result?.mfa_required) {
				setMfaChallenge(result);
				return;
			}
			if (result?.access_token) base44.auth.setToken(result.access_token);
			window.location.href = returnTo;
		} catch (err) {
			if (isAlreadyVerified(err)) setStep("already_verified");
			else setError(err.message || "Invalid verification code");
			setBusy(false);
		}
	}
	async function resend() {
		setError("");
		try {
			await base44.auth.resendOtp(email);
			toast("Code sent", { description: "Check your email for the new code." });
		} catch (err) {
			if (isAlreadyVerified(err)) setStep("already_verified");
			else setError(err.message || "Failed to resend code");
		}
	}
	if (mfaChallenge) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaScreen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaFlow, {
		challenge: mfaChallenge,
		returnTo
	}) });
	if (step === "already_verified") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: UserPlus,
		title: "Create your account",
		subtitle: "Sign up to get started",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-4 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-foreground",
				children: email
			}), " is already verified. Sign in to continue."]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
			to: "/login",
			returnTo,
			className: "inline-flex h-12 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90",
			children: "Sign in"
		})]
	});
	if (step === "otp") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		icon: UserPlus,
		title: "Create your account",
		subtitle: "Sign up to get started",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: verify,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-4 text-sm text-muted-foreground",
					children: [
						"We sent a 6-digit code to ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-foreground",
							children: email
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-6 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTP, {
						maxLength: 6,
						value: otpCode,
						onChange: setOtpCode,
						autoFocus: true,
						autoComplete: "one-time-code",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPGroup, { children: [
							0,
							1,
							2,
							3,
							4,
							5
						].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: i }, i)) })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
					busy,
					busyLabel: "Verifying...",
					disabled: busy || otpCode.length < 6,
					children: "Verify"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-center text-sm text-muted-foreground",
					children: [
						"Didn't receive the code?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: resend,
							className: "font-medium text-primary hover:underline",
							children: "Resend"
						})
					]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: UserPlus,
		title: "Create your account",
		subtitle: "Sign up to get started",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleButton, {
				returnTo,
				onError: setError
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrDivider, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: register,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "register-email",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "register-email",
								type: "email",
								autoComplete: "email",
								autoFocus: true,
								placeholder: "you@example.com",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								className: "h-12 pl-10",
								disabled: busy,
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "register-password",
							children: "Password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "register-password",
								type: "password",
								autoComplete: "new-password",
								placeholder: "••••••••",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								className: "h-12 pl-10",
								disabled: busy,
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "register-confirm",
							children: "Confirm password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "register-confirm",
								type: "password",
								autoComplete: "new-password",
								placeholder: "••••••••",
								value: confirm,
								onChange: (e) => setConfirm(e.target.value),
								className: "h-12 pl-10",
								disabled: busy,
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
						busy,
						busyLabel: "Creating account...",
						children: "Create account"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-sm text-muted-foreground",
				children: [
					"Already have an account?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
						to: "/login",
						returnTo,
						children: "Log in"
					})
				]
			})
		]
	});
}
// src/routes/register.jsx?tsr-split=component
var SplitComponent = RegisterPage;
export { SplitComponent as component };

//# sourceMappingURL=register-C2oFxM30.js.map