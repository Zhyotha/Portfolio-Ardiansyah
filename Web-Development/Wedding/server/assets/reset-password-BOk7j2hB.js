import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { a as base44, m as Link } from "./router-qtu1obe7.js";
import { r as createLucideIcon } from "./dist-Dpbge4kY.js";
import { t as Lock } from "./lock-W0FObhus.js";
import { n as require_jsx_runtime, r as require_react } from "./react-dom-Cq5Qccye.js";
import { a as SubmitButton, o as AuthLayout, t as AuthError } from "./parts-keQMnEKd.js";
import { n as Input, t as Label } from "./label-yAbbGKup.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TriangleAlert = createLucideIcon("TriangleAlert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
// src/components/auth/ResetPasswordPage.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ResetPasswordPage() {
	const token = new URLSearchParams(window.location.search).get("token");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(e) {
		e.preventDefault();
		setError("");
		if (password !== confirm) {
			setError("Passwords do not match");
			return;
		}
		setBusy(true);
		try {
			await base44.auth.resetPassword({
				resetToken: token,
				newPassword: password
			});
			window.location.href = "/login";
		} catch (err) {
			setError(err.message || "Failed to reset password");
			setBusy(false);
		}
	}
	if (!token) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		icon: TriangleAlert,
		title: "Invalid reset link",
		subtitle: "This password reset link is missing or invalid",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/forgot-password",
			className: "font-medium text-primary hover:underline",
			children: "Request a new link"
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-center text-sm text-foreground",
			children: "The link you used appears to be incomplete. Please request a new password reset email."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: Lock,
		title: "New password",
		subtitle: "Enter your new password below",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "reset-password",
						children: "New password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "reset-password",
							type: "password",
							autoComplete: "new-password",
							autoFocus: true,
							placeholder: "••••••••",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							className: "h-12 pl-10",
							required: true
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "reset-confirm",
						children: "Confirm password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "reset-confirm",
							type: "password",
							autoComplete: "new-password",
							placeholder: "••••••••",
							value: confirm,
							onChange: (e) => setConfirm(e.target.value),
							className: "h-12 pl-10",
							required: true
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
					busy,
					busyLabel: "Resetting...",
					children: "Reset password"
				})
			]
		})]
	});
}
// src/routes/reset-password.jsx?tsr-split=component
var SplitComponent = ResetPasswordPage;
export { SplitComponent as component };

//# sourceMappingURL=reset-password-BOk7j2hB.js.map