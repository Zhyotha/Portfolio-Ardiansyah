import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { t as Lock } from "./lock-W0FObhus.js";
import { r as createLucideIcon } from "./dist-Dpbge4kY.js";
import { t as Mail } from "./mail-BQGAbJDU.js";
import { n as require_jsx_runtime, r as require_react } from "./react-dom-Cq5Qccye.js";
import { a as SubmitButton, i as OrDivider, n as AuthLink, o as AuthLayout, r as GoogleButton, t as AuthError } from "./parts-keQMnEKd.js";
import { n as Input, t as Label } from "./label-yAbbGKup.js";
import { o as MfaScreen, t as MfaFlow } from "./MfaFlow-DJ_bxPfi.js";
import { a as base44, i as safeReturnTo, o as getAppParams } from "./router-qtu1obe7.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LogIn = createLucideIcon("LogIn", [
	["path", {
		d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",
		key: "u53s6r"
	}],
	["polyline", {
		points: "10 17 15 12 10 7",
		key: "1ail0h"
	}],
	["line", {
		x1: "15",
		x2: "3",
		y1: "12",
		y2: "12",
		key: "v6grx8"
	}]
]);
// src/lib/authMfa.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var appId = () => getAppParams().appId;
function authPath(suffix) {
	if (!/^[a-f0-9]{24}$/i.test(appId())) throw new Error("Invalid app ID");
	return `/api/apps/${appId()}/auth/${suffix}`;
}
async function post(suffix, body, token) {
	const response = await fetch(authPath(suffix), {
		method: "POST",
		credentials: "include",
		headers: {
			"Content-Type": "application/json",
			...token ? { Authorization: `Bearer ${token}` } : {}
		},
		body: JSON.stringify(body)
	});
	const result = await response.json();
	if (!response.ok) throw new Error(result.error?.message || result.detail || "Unable to sign in");
	return result;
}
async function loginWithMfa(email, password) {
	const result = await post("login", {
		email,
		password
	});
	if (result.access_token) base44.auth.setToken(result.access_token);
	return result;
}
// src/components/auth/LoginPage.jsx
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const returnTo = safeReturnTo();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [mfaChallenge, setMfaChallenge] = (0, import_react.useState)(null);
	async function submit(e) {
		e.preventDefault();
		setError("");
		setBusy(true);
		try {
			const result = await loginWithMfa(email, password);
			if (result.mfa_required) {
				setMfaChallenge(result);
				return;
			}
			window.location.href = returnTo;
		} catch (err) {
			setError(err.message || "Invalid email or password");
			setBusy(false);
		}
	}
	if (mfaChallenge) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaScreen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaFlow, {
		challenge: mfaChallenge,
		returnTo
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: LogIn,
		title: "Welcome back",
		subtitle: "Log in to your account",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleButton, {
				returnTo,
				onError: setError
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrDivider, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "login-email",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "login-email",
								type: "email",
								autoComplete: "email",
								autoFocus: true,
								placeholder: "you@example.com",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								className: "h-12 pl-10",
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "login-password",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
								to: "/forgot-password",
								returnTo,
								className: "text-xs text-primary hover:underline",
								children: "Forgot password?"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "login-password",
								type: "password",
								autoComplete: "current-password",
								placeholder: "••••••••",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								className: "h-12 pl-10",
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
						busy,
						busyLabel: "Logging in...",
						children: "Log in"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-sm text-muted-foreground",
				children: [
					"Don't have an account?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
						to: "/register",
						returnTo,
						children: "Create one"
					})
				]
			})
		]
	});
}
// src/routes/login.jsx?tsr-split=component
var SplitComponent = LoginPage;
export { SplitComponent as component };

//# sourceMappingURL=login-CeE3poK8.js.map