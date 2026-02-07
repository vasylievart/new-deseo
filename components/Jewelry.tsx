import HeaderSelect from "@/components/HeaderSelect";
import {useLanguage} from "@/hooks/LanguageContext";
import {useMemo} from "react";


const Jewelry = () => {
    const { t } = useLanguage();

    const jewelryOptions = useMemo(() => [
        {
            label: t("header.collections"),
            subOptions: [
                { label: t("header.spring-2025"), path: "/test/product/spring-2025" },
                { label: t("header.summer-2025"), path: "/test/product/summer-2025" },
                { label: t("header.autumn-2025"), path: "/test/product/autumn-2025" },
            ],
        },
        { label: t("header.rings"), path: "/test/product/rings" },
        { label: t("header.necklaces"), path: "/test/product/necklaces" },
        { label: t("header.bracelets"), path: "/test/product/bracelets" },
        { label: t("header.earrings"), path: "/test/product/earrings" },
    ], [t]);

    return <HeaderSelect title={t("header.jewelry")} options={jewelryOptions} />;
};

export default Jewelry;


