import { DetailButton } from "../actions/actions.styles";
import PlayArrow from "@mui/icons-material/PlayArrow";
import Search from "@mui/icons-material/Search";
import { ProviderId } from "md4k-constants";
import { searchStreaming, searchTorrent } from "../../../../../../utils/search";
import { type ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { useAppContext } from "../../../../../../context/app-context";

export type ActionsViewProps = {
  title: string;
  source: ProviderId;
};

export const ActionsView = ({
  title,
  source,
}: ActionsViewProps): ReactElement => {
  const { t } = useTranslation(["full_detail"]);
  const { providersById } = useAppContext();
  const canSearchExternalApp = !!providersById[source].searchUrl;

  return (
    <>
      {canSearchExternalApp && (
        <DetailButton
          color="primary"
          startIcon={<PlayArrow />}
          onClick={(): void => {
            window.open(
              searchStreaming(title, providersById[source].searchUrl),
              "movieView"
            );
          }}
        >
          {t("full_detail:actions.stream_movie")}
        </DetailButton>
      )}

      {source === ProviderId.NONE && (
        <DetailButton
          color="primary"
          startIcon={<Search />}
          onClick={(): void => {
            window.open(searchTorrent(title), "movieView");
          }}
        >
          {t("full_detail:actions.torrent_search")}
        </DetailButton>
      )}
    </>
  );
};
