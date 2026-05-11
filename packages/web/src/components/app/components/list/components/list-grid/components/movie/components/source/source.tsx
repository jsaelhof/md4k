import { type ReactElement } from "react";
import { SourceBorder, SourceImage, SourceLayout } from "./source.styles";
import { ProviderId } from "md4k-constants";
import { useTranslation } from "react-i18next";
import { type Maybe } from "../../../../../../../../../../__generated__/graphql";
import { useAppContext } from "../../../../../../../../../../context/app-context";
import { getLogoPath } from "../../../../../../../../../../utils/get-logo-path";

export type SourceProps = {
  source?: Maybe<ProviderId>;
};

const Source = ({ source }: SourceProps): ReactElement => {
  const { t } = useTranslation(["common"]);
  const { providersById } = useAppContext();

  return (
    <SourceLayout>
      <SourceBorder />
      <SourceImage
        aria-label={t(`common:sources.${source ?? ProviderId.NONE}`)}
        $logo={getLogoPath(
          (
            providersById[source as keyof typeof providersById] ??
            providersById[ProviderId.NONE]
          ).imageId
        )}
      />
    </SourceLayout>
  );
};

export default Source;
