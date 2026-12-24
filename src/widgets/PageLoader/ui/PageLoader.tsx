// import { cn } from "@/shared/lib/styling";
import { useTranslation } from "react-i18next";

import { Spinner } from "@/shared/ui/Spinner";

import styles from "./PageLoader.module.scss";

// interface PageLoaderProps {
//     fullscreen?: boolean;
// }

export const PageLoader = () => {
    // const { fullscreen = false } = props;
    const { t } = useTranslation();

    return (
        <div className={styles.wrapper}>
            <h3 className={styles.title}>{t("pageLoader.loading")}</h3>
            <Spinner size="lg" />
        </div>
    );
};
