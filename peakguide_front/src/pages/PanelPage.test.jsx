vi.mock('../features/summits/PersonalSummits', () => ({ default: () => null }));
import { HelmetProvider } from 'react-helmet-async';
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import PanelPage from "./PanelPage";

// mock AuthContext (musi odpowiadać temu co w PanelPage: "../auth/AuthContext")
vi.mock("../auth/useAuth", () => ({
	useAuth: () => ({
		status: "authed",
		user: { email: "admin@test.com", display_name: "Admin", is_admin: true },
	}),
}));

vi.mock("../api/messages", () => ({
	sendMessage: vi.fn(),
}));

// mock children sections (żeby nie odpalać fetchy)
vi.mock("../features/adminMessages/AdminMessagesSection", () => ({
	default: () => <div>AdminMessagesSection</div>,
}));
vi.mock("../features/adminPeaks/AdminPeaksSection", () => ({
	default: () => <div>AdminPeaksSection</div>,
}));
vi.mock("../features/adminUsers/AdminUsersSection", () => ({
	default: () => <div>AdminUsersSection</div>,
}));

// PanelPage importuje AdminTools z "./AdminTools"
vi.mock("./AdminTools", () => ({
	default: () => <div>AdminTools</div>,
}));

describe("PanelPage (admin)", () => {
	it("shows tabs and switches content", () => {
		render(<HelmetProvider><PanelPage lang='en' /></HelmetProvider>);

		// The catalogue dashboard is the admin landing view.
		expect(screen.getByText("AdminPeaksSection")).toBeInTheDocument();

		fireEvent.click(screen.getByRole("button", { name: /messages/i }));
		expect(screen.getByText("AdminMessagesSection")).toBeInTheDocument();

		fireEvent.click(screen.getByRole("button", { name: /peaks/i }));
		expect(screen.getByText("AdminPeaksSection")).toBeInTheDocument();

		fireEvent.click(screen.getByRole("button", { name: /users/i }));
		expect(screen.getByText("AdminUsersSection")).toBeInTheDocument();

		fireEvent.click(screen.getByRole("button", { name: /tools/i }));
		expect(screen.getByText("AdminTools")).toBeInTheDocument();
	});
});
