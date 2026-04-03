import React from "react";
import { Strings } from "../../../utilities/strings";
import { CustomLoaderView } from "./View";

interface CustomLoaderProps {
  visible: boolean;
  message?: string;
}

const CustomLoaderContainerComponent = ({
  visible,
  message = Strings.common.loading
}: CustomLoaderProps): React.JSX.Element => {
  return <CustomLoaderView visible={visible} message={message} />;
};

export const CustomLoaderContainer = React.memo(CustomLoaderContainerComponent);
