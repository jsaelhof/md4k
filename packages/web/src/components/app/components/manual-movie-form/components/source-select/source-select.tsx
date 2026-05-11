import {
  MenuItem,
  type SelectChangeEvent,
  type SelectProps,
} from "@mui/material";

import ListSelectItem from "../list-select-item/list-select-item";
import { type ReactElement } from "react";
import { RankedProviders, type ProviderId } from "md4k-constants";
import { useTranslation } from "react-i18next";
import { Select } from "./source-select.styles";
import { useAppContext } from "../../../../../../context/app-context";
import { getLogoPath } from "../../../../../../utils/get-logo-path";

export type SourceSelectProps = {
  value?: ProviderId | null;
  onChange: (value: ProviderId) => void;
  selectProps?: {
    inputRef?: SelectProps<number>["inputRef"];
  };
};

const SourceSelect = ({
  value,
  onChange,
  selectProps,
}: SourceSelectProps): ReactElement => {
  const { t } = useTranslation(["common"]);
  const { providersById } = useAppContext();

  return (
    <Select
      id="source"
      labelId="source"
      data-testid="source"
      variant="outlined"
      value={value || 0}
      onChange={({ target }: SelectChangeEvent<number>): void => {
        onChange(target.value as number); // Don't know why TS insists that value might also be a string.
      }}
      renderValue={(val: ProviderId): ReactElement => (
        <ListSelectItem
          value={val}
          label={t(`common:sources.${val}`)}
          imageUrl={getLogoPath(providersById[val].imageId)}
        />
      )}
      fullWidth
      {...selectProps}
    >
      {RankedProviders.map((sourceValue) => (
        <MenuItem key={sourceValue} value={sourceValue}>
          <ListSelectItem
            value={sourceValue}
            label={t(`common:sources.${sourceValue}`)}
            log={console.log(">>>>", sourceValue)}
            imageUrl={getLogoPath(providersById[sourceValue].imageId)}
          />
        </MenuItem>
      ))}
    </Select>
  );
};

export default SourceSelect;
