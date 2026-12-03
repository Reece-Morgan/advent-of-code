'use client';

import styled from "styled-components";
import { ReactNode, useId, useState } from "react";
import Link from "next/link";

interface Props {
	children: ReactNode;
	link: string;
	isStarted: boolean;
	status: "n/a" | "silver" | "gold";
}

const STARS = {
	gold: { src: "/gold-star.png", alt: "gold star" },
	silver: { src: "/silver-star.png", alt: "silver star" },
	"n/a": { src: "/empty-star.png", alt: "no star" },
} as const;

// Timings (ms). Opening is slower with a soft landing; closing is quicker.
const OPEN_MS = 650;
const CLOSE_MS = 450;
const STAR_DELAY_MS = 220; // star appears once the door has swung ~40deg clear

export const CalendarDoor = ({ children, link, isStarted, status }: Props) => {
	const [isOpen, setIsOpen] = useState(false);
	const linkId = useId();
	const day = Number(link.split("day-")[1]);
	const star = STARS[status];

	if (!isStarted) {
		return (
			<Wrapper>
				<DisabledDoor role="img" aria-label={`Day ${day}, locked`}>
					{children}
				</DisabledDoor>
			</Wrapper>
		);
	}

	return (
		<Wrapper>
			<DoorFrame>
				<Door
					type="button"
					$isOpen={isOpen}
					aria-label={`Day ${day}`}
					aria-expanded={isOpen}
					aria-controls={linkId}
					onClick={() => setIsOpen((open) => !open)}
				>
					{children}
				</Door>
				<StyledLink id={linkId} href={link} $isOpen={isOpen}>
					<StyledImg src={star.src} alt={`Day ${day}: ${star.alt} — view solution`} />
				</StyledLink>
			</DoorFrame>
		</Wrapper>
	);
};

const Wrapper = styled.div`
	font-weight: 800;
	margin: 15px;
`;

const DoorFrame = styled.div`
	position: relative;
	box-sizing: border-box;
	width: 175px;
	height: 175px;
	perspective: 600px;
	background-color: #1f9c0e;
	border: 5px dashed #fff;

	@media (max-width: 640px) {
		width: 100px;
		height: 100px;
		perspective: 350px;
	}
`;

const Door = styled.button<{ $isOpen: boolean }>`
	/* reset native button look */
	appearance: none;
	margin: 0;
	padding: 0;
	font: inherit;

	position: absolute;
	inset: -5px; /* cover the frame's dashed border */
	z-index: 1;
	box-sizing: border-box;
	display: flex;
	justify-content: center;
	align-items: center;
	color: #fff;
	background-color: #db1212;
	border: 5px solid #fff;
	font-size: 5em;
	cursor: pointer;

	transform-origin: left center;
	transform: rotateY(${(p) => (p.$isOpen ? "-80deg" : "0deg")});
	transition: transform
		${(p) =>
			p.$isOpen
				? `${OPEN_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` /* easeOutQuint: swings, then settles */
				: `${CLOSE_MS}ms cubic-bezier(0.55, 0, 0.45, 1)`}; /* easeInOut: pulls shut */
	will-change: transform;

	/* Darken the door as it turns away from the light — opacity only. */
	&::after {
		content: "";
		position: absolute;
		inset: 0;
		background: linear-gradient(to right, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.45));
		opacity: ${(p) => (p.$isOpen ? 1 : 0)};
		transition: inherit;
		transition-property: opacity;
		pointer-events: none;
	}

	&:focus-visible {
		outline: 3px solid #ffd700;
		outline-offset: 3px;
	}

	@media (max-width: 640px) {
		font-size: 3em;
	}

	@media (prefers-reduced-motion: reduce) {
		transition: none;
		&::after {
			transition: none;
		}
	}
`;

const StyledLink = styled(Link)<{ $isOpen: boolean }>`
    position: absolute;
    inset: 0;
    display: flex;
    justify-content: center;
    align-items: center;

    /* visibility:hidden = not clickable, not focusable, not in the a11y tree.
       Opening: becomes visible only after STAR_DELAY_MS, so a fast second
       click on the door can't land on the link and navigate.
       Closing: stops taking clicks immediately, and stays painted until the
       door has shut so the star doesn't vanish while still in view. */
    ${(p) =>
        p.$isOpen
            ? `
        visibility: visible;
        pointer-events: auto;
        opacity: 1;
        transform: scale(1);
        transition:
            visibility 0s linear ${STAR_DELAY_MS}ms,
            opacity 250ms ease-out ${STAR_DELAY_MS}ms,
            transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1) ${STAR_DELAY_MS}ms;
    `
            : `
        visibility: hidden;
        pointer-events: none;
        opacity: 0;
        transform: scale(0.6);
        transition:
            visibility 0s linear ${CLOSE_MS}ms,
            opacity 0s linear ${CLOSE_MS}ms,
            transform 0s linear ${CLOSE_MS}ms;
    `}

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

const StyledImg = styled.img`
    width: 90%;
    height: 90%;
`;

const DisabledDoor = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    color: #6a6e69;
    background-color: #414540;
    width: 175px;
    height: 175px;
    cursor: not-allowed;
    font-size: 5em;

    @media (max-width: 640px) {
        width: 100px;
        height: 100px;
        font-size: 3em;
    }
`;
