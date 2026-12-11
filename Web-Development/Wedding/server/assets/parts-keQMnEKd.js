import { n as require_jsx_runtime } from "./react-dom-Cq5Qccye.js";
import { c as Button, m as Link, r as returnToSearch } from "./router-qtu1obe7.js";
import { c as signInWithProvider, l as GoogleIcon, u as LoaderCircle } from "./label-yAbbGKup.js";
// src/components/auth/AuthLayout.jsx
var import_jsx_runtime = require_jsx_runtime();
function AuthLayout({ icon: Icon, title, subtitle, footer, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4 py-8 text-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "h-7 w-7 text-primary-foreground",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-bold tracking-tight",
							children: title
						}),
						subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: subtitle
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-sm",
					children
				}),
				footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-center text-sm text-muted-foreground",
					children: footer
				})
			]
		})
	});
}
// src/components/auth/parts.jsx
function AuthError({ children }) {
	if (!children) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "alert",
		className: "mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive",
		children
	});
}
function SubmitButton({ busy, busyLabel, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type: "submit",
		className: "h-12 w-full font-medium",
		disabled: busy,
		...props,
		children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
			className: "mr-2 h-4 w-4 animate-spin",
			"aria-hidden": "true"
		}), busyLabel] }) : children
	});
}
function GoogleButton({ returnTo, onError }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		type: "button",
		variant: "outline",
		className: "mb-6 h-12 w-full text-sm font-medium",
		onClick: () => signInWithProvider("google", returnTo).catch((err) => onError(err.message || "Unable to sign in with Google")),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, { className: "mr-2 h-5 w-5" }), "Continue with Google"]
	});
}
function OrDivider() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mb-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 flex items-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full border-t border-border" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative flex justify-center text-xs uppercase",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "bg-card px-3 text-muted-foreground",
				children: "or"
			})
		})]
	});
}
function AuthLink({ to, returnTo, className = "font-medium text-primary hover:underline", children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		search: returnToSearch(returnTo),
		className,
		children
	});
}
export { SubmitButton as a, OrDivider as i, AuthLink as n, AuthLayout as o, GoogleButton as r, AuthError as t };

//# sourceMappingURL=parts-keQMnEKd.js.map