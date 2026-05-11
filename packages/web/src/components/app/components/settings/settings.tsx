import { ProviderId as ProviderId } from "md4k-constants";
import { getLogoPath } from "../../../../utils/get-logo-path";
import {
  IOSSwitch,
  ProviderFormControlLabel,
  ProviderLabel,
  ProviderList,
  SettingsLayout,
  SettingsSectionSubtitle,
  SettingsSectionTitle,
} from "./settings.styles";
import { Card, CardContent } from "@mui/material";
import {
  updateProviderOptions,
  useUpdateProvider,
} from "./graphql/mutations/update-provider";
import { useCallback, useMemo } from "react";
import { useAppContext } from "../../../../context/app-context";
import { useTranslation } from "react-i18next";

export const Settings = () => {
  const { t } = useTranslation(["settings"]);
  const { setToast, providers } = useAppContext();
  const [updateProvider] = useUpdateProvider({
    onError: () =>
      setToast({
        message: t("settings:update_error"),
      }),
  });

  const onToggleProvider = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const currentProviderState = providers.find(
        ({ id }) => parseInt(event.target.name) === id
      );

      currentProviderState &&
        updateProvider(
          updateProviderOptions({
            ...currentProviderState,
            subscribed: event.target.checked,
          })
        );
    },
    [providers, updateProvider]
  );

  const subscriptionProviders = useMemo(
    () => providers.filter(({ id }) => id !== ProviderId.NONE),
    [providers]
  );

  return (
    <SettingsLayout>
      <Card>
        <CardContent>
          <SettingsSectionTitle>
            {t("settings:provider_title")}
          </SettingsSectionTitle>

          <SettingsSectionSubtitle>
            Configure currently subscribed providers.
          </SettingsSectionSubtitle>

          <ProviderList>
            {subscriptionProviders.map(
              ({ id, imageId, subscribed, permanent }) => (
                <ProviderFormControlLabel
                  key={id}
                  control={
                    <IOSSwitch
                      sx={{ mx: 2 }}
                      color="primary"
                      name={id.toString()}
                      checked={subscribed}
                      disabled={permanent}
                      onChange={onToggleProvider}
                    />
                  }
                  label={
                    <ProviderLabel>
                      <img src={getLogoPath(imageId, "large")} />
                    </ProviderLabel>
                  }
                  labelPlacement="start"
                />
              )
            )}
          </ProviderList>
        </CardContent>
      </Card>
    </SettingsLayout>
  );
};
