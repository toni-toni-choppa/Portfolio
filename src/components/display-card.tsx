import type { ReactNode } from "react";
import styles from './display-card.module.css'

function DisplayCard({ children }: { children: ReactNode }) {
    return (
        <>
            <div className={styles.displayCard}>
                {children}
            </div>
        </>
    )
}

function Banner({ children }: { children: ReactNode }) {
    return (
        <>
            <div className={styles.displayCardBanner}>
                {children}
            </div>
        </>
    )
}

function TitleContainer({ children }: { children: ReactNode }) {
    return (
        <>
            <div className={styles.displayCardTitleContainer}>
                {children}
            </div>
        </>
    )
}

function TitleText({ children }: { children: ReactNode }) {
    return (
        <>
            <span className={styles.displayCardTitleText}>
                {children}
            </span>
        </>
    )
}

function Title({ children }: { children: ReactNode }) {
    return (
        <>
            <h3 className={styles.displayCardTitle}>
                {children}
            </h3>
        </>
    )
}

function Description({ children }: { children: ReactNode }) {
    return (
        <>
            <p className={styles.displayCardDescription}>
                {children}
            </p>
        </>
    )
}

function Tag({ children }: { children: ReactNode }) {
    return (
        <>
            <div className={styles.displayCardTag}>
                {children}
            </div>
        </>
    )
}

function Icon({ children }: { children: ReactNode }) {
    return (
        <>
            <div className={styles.displayCardIcon}>
                {children}
            </div>
        </>
    )
}

DisplayCard.Banner = Banner;
DisplayCard.TitleContainer = TitleContainer;
DisplayCard.Title = Title;
DisplayCard.Description = Description;
DisplayCard.Tag = Tag;
DisplayCard.Icon = Icon;
DisplayCard.TitleText = TitleText;

export { DisplayCard };