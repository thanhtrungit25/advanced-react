import { useTranslation } from "react-i18next";

import PageErrorIcon from "@/shared/assets/icons/PageError.svg?react";

import styles from "./PageError.module.scss";
import { Button } from "@/shared/ui/Button";

interface PageErrorProps {
    error?: string;
}

export const PageError = ({ error }: PageErrorProps) => {
    const { t } = useTranslation();

    const reloadPage = () => {
        location.reload();
    };

    const description = error ?? t("pageError.description");

    return (
        <div className={styles.wrapper}>
            <div className={styles.content}>
                <PageErrorIcon className={styles.icon} />
                <h3 className={styles.title}>{t("pageError.title")}</h3>
                <p className={styles.description}>{description}</p>
                <Button
                    onClick={reloadPage}
                    theme="primary"
                    form="rounded"
                    className={styles.button}
                >
                    {t("pageError.reload")}
                </Button>
            </div>
        </div>
    );
};
