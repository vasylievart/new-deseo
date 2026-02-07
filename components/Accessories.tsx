import HeaderSelect from "@/components/HeaderSelect";
import {useLanguage} from "@/hooks/LanguageContext";
import {useMemo} from "react";

const Jewelry = () => {
    const { t } = useLanguage();

    const accessoriesOptions = useMemo(() => [
        {
            label: t("header.collections"),
            subOptions: [
                { label: t("header.spring-2025"), path: "/test/product/spring-2025" },
                { label: t("header.summer-2025"), path: "/test/product/summer-2025" },
                { label: t("header.autumn-2025"), path: "/test/product/autumn-2025" }
            ]
        },
        { label: t("header.bags"), path: "/test/product/bags" },
        { label: t("header.brooches"), path: "/test/product/brooches" }
    ], [t]);

    return <HeaderSelect title={t("header.accessories")} options={accessoriesOptions} />;

}





export default Jewelry;
