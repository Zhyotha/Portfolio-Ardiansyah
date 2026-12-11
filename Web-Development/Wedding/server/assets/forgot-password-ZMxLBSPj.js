import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { r as createLucideIcon } from "./dist-Dpbge4kY.js";
import { t as Mail } from "./mail-BQGAbJDU.js";
import { n as require_jsx_runtime, r as require_react } from "./react-dom-Cq5Qccye.js";
import { a as base44, i as safeReturnTo } from "./router-qtu1obe7.js";
import { a as SubmitButton, n as AuthLink, o as AuthLayout } from "./parts-keQMnEKd.js";
import { n as Input, t as Label } from "./label-yAbbGKup.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowLeft = createLucideIcon("ArrowLeft", [["path", {
	d: "m12 19-7-7 7-7",
	key: "1l729n"
}], ["path", {
	d: "M19 12H5",
	key: "x3x0zl"
}]]);
// src/components/auth/ForgotPasswordPage.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ForgotPasswordPage() {
	const returnTo = safeReturnTo();
	const [email, setEmail] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	async function submit(e) {
		e.preventDefault();
		setBusy(true);
		try {
			await base44.auth.resetPasswordRequest(email);
		} catch {} finally {
			setBusy(false);
			setSent(true);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: Mail,
		title: "Reset password",
		subtitle: "We'll send you a link to reset it",
		children: [sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-center text-sm text-foreground",
			children: "If an account exists with that email, you'll receive a password reset link shortly."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "forgot-email",
					children: "Email address"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
						className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "forgot-email",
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
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
				busy,
				busyLabel: "Sending...",
				children: "Send reset link"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-center text-sm text-muted-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLink, {
				to: "/login",
				returnTo,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
					className: "mr-1 inline h-3 w-3",
					"aria-hidden": "true"
				}), "Back to log in"]
			})
		})]
	});
}
// src/routes/forgot-password.jsx?tsr-split=component
var SplitComponent = ForgotPasswordPage;
export { SplitComponent as component };

//# sourceMappingURL=forgot-password-ZMxLBSPj.js.map