import type { ComponentType } from 'react';

import ButtonDemo, { code as buttonDemoCode } from './button/button-demo';
import ButtonPrimary, {
  code as buttonPrimaryCode,
} from './button/button-primary';
import ButtonNeutral, {
  code as buttonNeutralCode,
} from './button/button-neutral';
import ButtonError, { code as buttonErrorCode } from './button/button-error';
import ButtonSize, { code as buttonSizeCode } from './button/button-size';
import ButtonDisabled, {
  code as buttonDisabledCode,
} from './button/button-disabled';
import ButtonWithIcon, {
  code as buttonWithIconCode,
} from './button/button-with-icon';
import ButtonFullWidth, {
  code as buttonFullWidthCode,
} from './button/button-full-width';
import ButtonAsChild, {
  code as buttonAsChildCode,
} from './button/button-as-child';
import ButtonComposition, {
  code as buttonCompositionCode,
} from './button/button-composition';
import ButtonGroupDemo, {
  code as buttonGroupDemoCode,
} from './button-group/button-group-demo';
import ButtonGroupSize, {
  code as buttonGroupSizeCode,
} from './button-group/button-group-size';
import ButtonGroupToggleGroup, {
  code as buttonGroupToggleGroupCode,
} from './button-group/button-group-toggle-group';
import CompactButtonDemo, {
  code as compactButtonDemoCode,
} from './compact-button/compact-button-demo';
import CompactButtonStroke, {
  code as compactButtonStrokeCode,
} from './compact-button/compact-button-stroke';
import CompactButtonGhost, {
  code as compactButtonGhostCode,
} from './compact-button/compact-button-ghost';
import CompactButtonWhite, {
  code as compactButtonWhiteCode,
} from './compact-button/compact-button-white';
import CompactButtonModifiable, {
  code as compactButtonModifiableCode,
} from './compact-button/compact-button-modifiable';
import CompactButtonSize, {
  code as compactButtonSizeCode,
} from './compact-button/compact-button-size';
import CompactButtonFullRadius, {
  code as compactButtonFullRadiusCode,
} from './compact-button/compact-button-full-radius';
import CompactButtonDisabled, {
  code as compactButtonDisabledCode,
} from './compact-button/compact-button-disabled';
import CompactButtonAsChild, {
  code as compactButtonAsChildCode,
} from './compact-button/compact-button-as-child';
import CompactButtonComposition, {
  code as compactButtonCompositionCode,
} from './compact-button/compact-button-composition';
import FancyButtonDemo, {
  code as fancyButtonDemoCode,
} from './fancy-button/fancy-button-demo';
import FancyButtonNeutral, {
  code as fancyButtonNeutralCode,
} from './fancy-button/fancy-button-neutral';
import FancyButtonPrimary, {
  code as fancyButtonPrimaryCode,
} from './fancy-button/fancy-button-primary';
import FancyButtonDestructive, {
  code as fancyButtonDestructiveCode,
} from './fancy-button/fancy-button-destructive';
import FancyButtonBasic, {
  code as fancyButtonBasicCode,
} from './fancy-button/fancy-button-basic';
import FancyButtonWithIcon, {
  code as fancyButtonWithIconCode,
} from './fancy-button/fancy-button-with-icon';
import FancyButtonSize, {
  code as fancyButtonSizeCode,
} from './fancy-button/fancy-button-size';
import FancyButtonDisabled, {
  code as fancyButtonDisabledCode,
} from './fancy-button/fancy-button-disabled';
import FancyButtonAsChild, {
  code as fancyButtonAsChildCode,
} from './fancy-button/fancy-button-as-child';
import FancyButtonComposition, {
  code as fancyButtonCompositionCode,
} from './fancy-button/fancy-button-composition';
import LinkButtonDemo, {
  code as linkButtonDemoCode,
} from './link-button/link-button-demo';
import LinkButtonGray, {
  code as linkButtonGrayCode,
} from './link-button/link-button-gray';
import LinkButtonBlack, {
  code as linkButtonBlackCode,
} from './link-button/link-button-black';
import LinkButtonPrimary, {
  code as linkButtonPrimaryCode,
} from './link-button/link-button-primary';
import LinkButtonError, {
  code as linkButtonErrorCode,
} from './link-button/link-button-error';
import LinkButtonModifiable, {
  code as linkButtonModifiableCode,
} from './link-button/link-button-modifiable';
import LinkButtonSize, {
  code as linkButtonSizeCode,
} from './link-button/link-button-size';
import LinkButtonUnderline, {
  code as linkButtonUnderlineCode,
} from './link-button/link-button-underline';
import LinkButtonWithIcon, {
  code as linkButtonWithIconCode,
} from './link-button/link-button-with-icon';
import LinkButtonDisabled, {
  code as linkButtonDisabledCode,
} from './link-button/link-button-disabled';
import LinkButtonAsChild, {
  code as linkButtonAsChildCode,
} from './link-button/link-button-as-child';
import LinkButtonComposition, {
  code as linkButtonCompositionCode,
} from './link-button/link-button-composition';
import AvatarGroupDemo, {
  code as avatarGroupDemoCode,
} from './avatar-group/avatar-group-demo';
import AvatarGroupSize, {
  code as avatarGroupSizeCode,
} from './avatar-group/avatar-group-size';
import AvatarGroupCompactDemo, {
  code as avatarGroupCompactDemoCode,
} from './avatar-group-compact/avatar-group-compact-demo';
import AvatarGroupCompactStroke, {
  code as avatarGroupCompactStrokeCode,
} from './avatar-group-compact/avatar-group-compact-stroke';
import AvatarGroupCompactSize, {
  code as avatarGroupCompactSizeCode,
} from './avatar-group-compact/avatar-group-compact-size';
import AvatarDemo, { code as avatarDemoCode } from './avatar/avatar-demo';
import AvatarColor, { code as avatarColorCode } from './avatar/avatar-color';
import AvatarSize, { code as avatarSizeCode } from './avatar/avatar-size';
import AvatarTextContent, {
  code as avatarTextContentCode,
} from './avatar/avatar-text-content';
import AvatarPlaceholder, {
  code as avatarPlaceholderCode,
} from './avatar/avatar-placeholder';
import AvatarStatus, { code as avatarStatusCode } from './avatar/avatar-status';
import AvatarNotification, {
  code as avatarNotificationCode,
} from './avatar/avatar-notification';
import AvatarBrandLogo, {
  code as avatarBrandLogoCode,
} from './avatar/avatar-brand-logo';
import AvatarIndicatorCustomSvg, {
  code as avatarIndicatorCustomSvgCode,
} from './avatar/avatar-indicator-custom-svg';
import AvatarAsLink, { code as avatarAsLinkCode } from './avatar/avatar-as-link';
import AvatarAsNextImage, {
  code as avatarAsNextImageCode,
} from './avatar/avatar-as-next-image';
import AvatarComposition, {
  code as avatarCompositionCode,
} from './avatar/avatar-composition';
import BadgeDemo, { code as badgeDemoCode } from './badge/badge-demo';
import BadgeFilled, { code as badgeFilledCode } from './badge/badge-filled';
import BadgeLight, { code as badgeLightCode } from './badge/badge-light';
import BadgeLighter, { code as badgeLighterCode } from './badge/badge-lighter';
import BadgeStroke, { code as badgeStrokeCode } from './badge/badge-stroke';
import BadgeColors, { code as badgeColorsCode } from './badge/badge-colors';
import BadgeSize, { code as badgeSizeCode } from './badge/badge-size';
import BadgeSquare, { code as badgeSquareCode } from './badge/badge-square';
import BadgeWithIcon, {
  code as badgeWithIconCode,
} from './badge/badge-with-icon';
import BadgeWithDot, { code as badgeWithDotCode } from './badge/badge-with-dot';
import BadgeDisabled, {
  code as badgeDisabledCode,
} from './badge/badge-disabled';
import BadgeAsChild, { code as badgeAsChildCode } from './badge/badge-as-child';
import BannerDemo, { code as bannerDemoCode } from './banner/banner-demo';
import BannerError, { code as bannerErrorCode } from './banner/banner-error';
import BannerWarning, {
  code as bannerWarningCode,
} from './banner/banner-warning';
import BannerSuccess, {
  code as bannerSuccessCode,
} from './banner/banner-success';
import BannerInformation, {
  code as bannerInformationCode,
} from './banner/banner-information';
import BannerFeature, {
  code as bannerFeatureCode,
} from './banner/banner-feature';
import DataTableRowSelection, {
  code as dataTableRowSelectionCode,
} from './data-table/data-table-row-selection';
import DividerDemo, { code as dividerDemoCode } from './divider/divider-demo';
import DividerLine, { code as dividerLineCode } from './divider/divider-line';
import DividerLineSpacing, {
  code as dividerLineSpacingCode,
} from './divider/divider-line-spacing';
import DividerLineText, {
  code as dividerLineTextCode,
} from './divider/divider-line-text';
import DividerText, { code as dividerTextCode } from './divider/divider-text';
import DividerSolidText, {
  code as dividerSolidTextCode,
} from './divider/divider-solid-text';
import DividerContent, {
  code as dividerContentCode,
} from './divider/divider-content';
import KbdDemo, { code as kbdDemoCode } from './kbd/kbd-demo';
import ProgressBarDemo, {
  code as progressBarDemoCode,
} from './progress-bar/progress-bar-demo';
import ProgressBarColor, {
  code as progressBarColorCode,
} from './progress-bar/progress-bar-color';
import ProgressBarWithLabel, {
  code as progressBarWithLabelCode,
} from './progress-bar/progress-bar-with-label';
import ProgressBarAdvanced, {
  code as progressBarAdvancedCode,
} from './progress-bar/progress-bar-advanced';
import ProgressCircleDemo, {
  code as progressCircleDemoCode,
} from './progress-circle/progress-circle-demo';
import ProgressCircleSize, {
  code as progressCircleSizeCode,
} from './progress-circle/progress-circle-size';
import RatingReview, { code as ratingReviewCode } from './rating/rating-review';
import RatingReviewWithLabel, {
  code as ratingReviewWithLabelCode,
} from './rating/rating-review-with-label';
import RatingCell, { code as ratingCellCode } from './rating/rating-cell';
import RatingBarStar, {
  code as ratingBarStarCode,
} from './rating/rating-bar-star';
import RatingBarHeart, {
  code as ratingBarHeartCode,
} from './rating/rating-bar-heart';
import RatingBarSingleSelectable, {
  code as ratingBarSingleSelectableCode,
} from './rating/rating-bar-single-selectable';
import RatingBarWithTextarea, {
  code as ratingBarWithTextareaCode,
} from './rating/rating-bar-with-textarea';
import StatusBadgeDemo, {
  code as statusBadgeDemoCode,
} from './status-badge/status-badge-demo';
import StatusBadgeDisabled, {
  code as statusBadgeDisabledCode,
} from './status-badge/status-badge-disabled';
import StatusBadgeCompleted, {
  code as statusBadgeCompletedCode,
} from './status-badge/status-badge-completed';
import StatusBadgeFailed, {
  code as statusBadgeFailedCode,
} from './status-badge/status-badge-failed';
import StatusBadgePending, {
  code as statusBadgePendingCode,
} from './status-badge/status-badge-pending';
import StatusBadgeAsChild, {
  code as statusBadgeAsChildCode,
} from './status-badge/status-badge-as-child';
import TagDemo, { code as tagDemoCode } from './tag/tag-demo';
import TagStroke, { code as tagStrokeCode } from './tag/tag-stroke';
import TagGray, { code as tagGrayCode } from './tag/tag-gray';
import TagDisabled, { code as tagDisabledCode } from './tag/tag-disabled';
import TagWithImage, { code as tagWithImageCode } from './tag/tag-with-image';
import TagWithAvatar, {
  code as tagWithAvatarCode,
} from './tag/tag-with-avatar';
import TagDismissable, {
  code as tagDismissableCode,
} from './tag/tag-dismissable';
import AlertDemo, { code as alertDemoCode } from './alert/alert-demo';
import AlertFilled, { code as alertFilledCode } from './alert/alert-filled';
import AlertLight, { code as alertLightCode } from './alert/alert-light';
import AlertLighter, { code as alertLighterCode } from './alert/alert-lighter';
import AlertStroke, { code as alertStrokeCode } from './alert/alert-stroke';
import AlertSizeXsmall, {
  code as alertSizeXsmallCode,
} from './alert/alert-size-xsmall';
import AlertSizeSmall, {
  code as alertSizeSmallCode,
} from './alert/alert-size-small';
import AlertSizeLarge, {
  code as alertSizeLargeCode,
} from './alert/alert-size-large';
import NotificationDemo, {
  code as notificationDemoCode,
} from './notification/notification-demo';
import NotificationVariants, {
  code as notificationVariantsCode,
} from './notification/notification-variants';
import NotificationWithAction, {
  code as notificationWithActionCode,
} from './notification/notification-with-action';
import NotificationWithLink, {
  code as notificationWithLinkCode,
} from './notification/notification-with-link';
import NotificationWithSecondaryAction, {
  code as notificationWithSecondaryActionCode,
} from './notification/notification-with-secondary-action';
import ToastDemo, { code as toastDemoCode } from './toast/toast-demo';
import ToastNonDismissable, {
  code as toastNonDismissableCode,
} from './toast/toast-non-dismissable';
import ToastSonnerOptions, {
  code as toastSonnerOptionsCode,
} from './toast/toast-sonner-options';
import TooltipDemo, { code as tooltipDemoCode } from './tooltip/tooltip-demo';
import TooltipLight, { code as tooltipLightCode } from './tooltip/tooltip-light';
import TooltipSize, { code as tooltipSizeCode } from './tooltip/tooltip-size';
import TooltipPosition, {
  code as tooltipPositionCode,
} from './tooltip/tooltip-position';
import TooltipHtmlContent, {
  code as tooltipHtmlContentCode,
} from './tooltip/tooltip-html-content';
import CheckboxDemo, { code as checkboxDemoCode } from './checkbox/checkbox-demo';
import CheckboxDisabled, {
  code as checkboxDisabledCode,
} from './checkbox/checkbox-disabled';
import CheckboxWithLabel, {
  code as checkboxWithLabelCode,
} from './checkbox/checkbox-with-label';
import CheckboxWithAdvancedLabel, {
  code as checkboxWithAdvancedLabelCode,
} from './checkbox/checkbox-with-advanced-label';
import ColorPickerDemo, {
  code as colorPickerDemoCode,
} from './color-picker/color-picker-demo';
import ColorPickerWithPopover, {
  code as colorPickerWithPopoverCode,
} from './color-picker/color-picker-with-popover';
import DatepickerDemo, {
  code as datepickerDemoCode,
} from './datepicker/datepicker-demo';
import DatepickerPopover, {
  code as datepickerPopoverCode,
} from './datepicker/datepicker-popover';
import DatepickerApproval, {
  code as datepickerApprovalCode,
} from './datepicker/datepicker-approval';
import DatepickerRange, {
  code as datepickerRangeCode,
} from './datepicker/datepicker-range';
import DigitInputDemo, {
  code as digitInputDemoCode,
} from './digit-input/digit-input-demo';
import DigitInputHasError, {
  code as digitInputHasErrorCode,
} from './digit-input/digit-input-has-error';
import DigitInputDisabled, {
  code as digitInputDisabledCode,
} from './digit-input/digit-input-disabled';
import DigitInputSquare, {
  code as digitInputSquareCode,
} from './digit-input/digit-input-square';
import FileUploadDemo, {
  code as fileUploadDemoCode,
} from './file-upload/file-upload-demo';
import FileFormatIconDemo, {
  code as fileFormatIconDemoCode,
} from './file-upload/file-format-icon-demo';
import HintDemo, { code as hintDemoCode } from './hint/hint-demo';
import HintDisabled, { code as hintDisabledCode } from './hint/hint-disabled';
import HintHasError, { code as hintHasErrorCode } from './hint/hint-has-error';
import InputDemo, { code as inputDemoCode } from './input/input-demo';
import InputIcon, { code as inputIconCode } from './input/input-icon';
import InputSize, { code as inputSizeCode } from './input/input-size';
import InputAffix, { code as inputAffixCode } from './input/input-affix';
import InputInlineAffix, {
  code as inputInlineAffixCode,
} from './input/input-inline-affix';
import InputWithLabelAndHint, {
  code as inputWithLabelAndHintCode,
} from './input/input-with-label-and-hint';
import InputWithKbd, { code as inputWithKbdCode } from './input/input-with-kbd';
import InputPassword, { code as inputPasswordCode } from './input/input-password';
import InputPasswordWithLevels, {
  code as inputPasswordWithLevelsCode,
} from './input/input-password-with-levels';
import InputDisabled, { code as inputDisabledCode } from './input/input-disabled';
import InputHasError, { code as inputHasErrorCode } from './input/input-has-error';
import InputWithButton, {
  code as inputWithButtonCode,
} from './input/input-with-button';
import InputPayment, { code as inputPaymentCode } from './input/input-payment';
import InputWithSelect, {
  code as inputWithSelectCode,
} from './input/input-with-select';
import InputWithInlineSelect, {
  code as inputWithInlineSelectCode,
} from './input/input-with-inline-select';
import InputWithTags, { code as inputWithTagsCode } from './input/input-with-tags';
import InputDateReactAria, {
  code as inputDateReactAriaCode,
} from './input/input-date-react-aria';
import InputCounterReactAria, {
  code as inputCounterReactAriaCode,
} from './input/input-counter-react-aria';
import InputComposition, {
  code as inputCompositionCode,
} from './input/input-composition';
import LabelDemo, { code as labelDemoCode } from './label/label-demo';
import RadioDemo, { code as radioDemoCode } from './radio/radio-demo';
import RadioDisabled, { code as radioDisabledCode } from './radio/radio-disabled';
import RadioWithLabel, {
  code as radioWithLabelCode,
} from './radio/radio-with-label';
import RadioWithAdvancedLabel, {
  code as radioWithAdvancedLabelCode,
} from './radio/radio-with-advanced-label';
import SelectDemo, { code as selectDemoCode } from './select/select-demo';
import SelectWithLabelAndHint, {
  code as selectWithLabelAndHintCode,
} from './select/select-with-label-and-hint';
import SelectIcons, { code as selectIconsCode } from './select/select-icons';
import SelectSize, { code as selectSizeCode } from './select/select-size';
import SelectCountry, {
  code as selectCountryCode,
} from './select/select-country';
import SelectPaymentMethod, {
  code as selectPaymentMethodCode,
} from './select/select-payment-method';
import SelectUser, { code as selectUserCode } from './select/select-user';
import SelectDisabled, {
  code as selectDisabledCode,
} from './select/select-disabled';
import SelectCompactPaging, {
  code as selectCompactPagingCode,
} from './select/select-compact-paging';
import SelectCompactCountry, {
  code as selectCompactCountryCode,
} from './select/select-compact-country';
import SelectCompactSize, {
  code as selectCompactSizeCode,
} from './select/select-compact-size';
import SelectInlineCountry, {
  code as selectInlineCountryCode,
} from './select/select-inline-country';
import SelectInlineWithInput, {
  code as selectInlineWithInputCode,
} from './select/select-inline-with-input';
import SelectCompactForInputWithInput, {
  code as selectCompactForInputWithInputCode,
} from './select/select-compact-for-input-with-input';
import SelectCompactForInputSize, {
  code as selectCompactForInputSizeCode,
} from './select/select-compact-for-input-size';
import SliderDemo, { code as sliderDemoCode } from './slider/slider-demo';
import SliderRange, { code as sliderRangeCode } from './slider/slider-range';
import SliderWithTooltip, {
  code as sliderWithTooltipCode,
} from './slider/slider-with-tooltip';
import SwitchDemo, { code as switchDemoCode } from './switch/switch-demo';
import SwitchDisabled, {
  code as switchDisabledCode,
} from './switch/switch-disabled';
import SwitchWithLabel, {
  code as switchWithLabelCode,
} from './switch/switch-with-label';
import SwitchWithAdvancedLabel, {
  code as switchWithAdvancedLabelCode,
} from './switch/switch-with-advanced-label';
import TextareaDemo, { code as textareaDemoCode } from './textarea/textarea-demo';
import TextareaInteractiveCounter, {
  code as textareaInteractiveCounterCode,
} from './textarea/textarea-interactive-counter';
import TextareaHasError, {
  code as textareaHasErrorCode,
} from './textarea/textarea-has-error';
import TextareaWithLabelAndHint, {
  code as textareaWithLabelAndHintCode,
} from './textarea/textarea-with-label-and-hint';
import TextareaDisabled, {
  code as textareaDisabledCode,
} from './textarea/textarea-disabled';
import TextareaSimple, {
  code as textareaSimpleCode,
} from './textarea/textarea-simple';
import TextareaSimpleResize, {
  code as textareaSimpleResizeCode,
} from './textarea/textarea-simple-resize';
import TextareaSimpleHasError, {
  code as textareaSimpleHasErrorCode,
} from './textarea/textarea-simple-has-error';
import TextareaSimpleDisabled, {
  code as textareaSimpleDisabledCode,
} from './textarea/textarea-simple-disabled';
import AccordionDemo, {
  code as accordionDemoCode,
} from './accordion/accordion-demo';
import AccordionArrowPosition, {
  code as accordionArrowPositionCode,
} from './accordion/accordion-arrow-position';
import BreadcrumbDemo, {
  code as breadcrumbDemoCode,
} from './breadcrumb/breadcrumb-demo';
import BreadcrumbAsLink, {
  code as breadcrumbAsLinkCode,
} from './breadcrumb/breadcrumb-as-link';
import BreadcrumbSlashSeparator, {
  code as breadcrumbSlashSeparatorCode,
} from './breadcrumb/breadcrumb-slash-separator';
import SegmentedControlDemo, {
  code as segmentedControlDemoCode,
} from './segmented-control/segmented-control-demo';
import SegmentedControlRounded, {
  code as segmentedControlRoundedCode,
} from './segmented-control/segmented-control-rounded';
import TabMenuHorizontalDemo, {
  code as tabMenuHorizontalDemoCode,
} from './tab-menu-horizontal/tab-menu-horizontal-demo';
import TabsDemo, { code as tabsDemoCode } from './v2/tabs-demo';
import V2SelectDemo, { code as v2SelectDemoCode } from './v2/select-demo';
import V2SwitchDemo, { code as v2SwitchDemoCode } from './v2/switch-demo';
import V2CheckboxDemo, { code as v2CheckboxDemoCode } from './v2/checkbox-demo';
import V2RadioDemo, { code as v2RadioDemoCode } from './v2/radio-demo';
import V2SliderDemo, { code as v2SliderDemoCode } from './v2/slider-demo';
import V2InputDemo, { code as v2InputDemoCode } from './v2/input-demo';
import V2TextareaDemo, { code as v2TextareaDemoCode } from './v2/textarea-demo';
import V2TooltipDemo, { code as v2TooltipDemoCode } from './v2/tooltip-demo';
import V2PopoverDemo, { code as v2PopoverDemoCode } from './v2/popover-demo';
import V2DialogDemo, { code as v2DialogDemoCode } from './v2/dialog-demo';
import V2DropdownDemo, { code as v2DropdownDemoCode } from './v2/dropdown-demo';
import V2InputClearDemo, { code as v2InputClearDemoCode } from './v2/input-clear-demo';
import V2ComboboxGroupsDemo, { code as v2ComboboxGroupsDemoCode } from './v2/combobox-groups-demo';
import V2AutocompleteGroupsDemo, { code as v2AutocompleteGroupsDemoCode } from './v2/autocomplete-groups-demo';
import V2DropdownOptionsDemo, { code as v2DropdownOptionsDemoCode } from './v2/dropdown-options-demo';
import V2SelectSearchDemo, { code as v2SelectSearchDemoCode } from './v2/select-search-demo';
import V2CheckboxGroupDemo, { code as v2CheckboxGroupDemoCode } from './v2/checkbox-group-demo';
import V2DrawerDemo, { code as v2DrawerDemoCode } from './v2/drawer-demo';
import V2AccordionDemo, { code as v2AccordionDemoCode } from './v2/accordion-demo';
import V2ButtonDemo, { code as v2ButtonDemoCode } from './v2/button-demo';
import V2ButtonCompositionDemo, { code as v2ButtonCompositionDemoCode } from './v2/button-composition-demo';
import V2ButtonRetryDemo, { code as v2ButtonRetryDemoCode } from './v2/button-retry-demo';
import V2ButtonLinkDemo, { code as v2ButtonLinkDemoCode } from './v2/button-link-demo';
import V2ButtonFullWidthDemo, { code as v2ButtonFullWidthDemoCode } from './v2/button-full-width-demo';
import V2ButtonWithIconDemo, { code as v2ButtonWithIconDemoCode } from './v2/button-with-icon-demo';
import V2ButtonDisabledDemo, { code as v2ButtonDisabledDemoCode } from './v2/button-disabled-demo';
import V2ButtonSizeDemo, { code as v2ButtonSizeDemoCode } from './v2/button-size-demo';
import V2ButtonErrorDemo, { code as v2ButtonErrorDemoCode } from './v2/button-error-demo';
import V2ButtonNeutralDemo, { code as v2ButtonNeutralDemoCode } from './v2/button-neutral-demo';
import V2ButtonPrimaryDemo, { code as v2ButtonPrimaryDemoCode } from './v2/button-primary-demo';
import V2ButtonPendingDemo, { code as v2ButtonPendingDemoCode } from './v2/button-pending-demo';
import V2ButtonGroupDemo, { code as v2ButtonGroupDemoCode } from './v2/button-group-demo';
import V2SegmentedControlDemo, { code as v2SegmentedControlDemoCode } from './v2/segmented-control-demo';
import V2DigitInputDemo, { code as v2DigitInputDemoCode } from './v2/digit-input-demo';
import V2ProgressBarDemo, { code as v2ProgressBarDemoCode } from './v2/progress-bar-demo';
import V2PaginationDemo, { code as v2PaginationDemoCode } from './v2/pagination-demo';
import V2ProgressCircleDemo, { code as v2ProgressCircleDemoCode } from './v2/progress-circle-demo';
import V2AvatarDemo, { code as v2AvatarDemoCode } from './v2/avatar-demo';
import V2RatingDemo, { code as v2RatingDemoCode } from './v2/rating-demo';
import V2DividerDemo, { code as v2DividerDemoCode } from './v2/divider-demo';
import V2CollapsibleDemo, { code as v2CollapsibleDemoCode } from './v2/collapsible-demo';
import V2LabelDemo, { code as v2LabelDemoCode } from './v2/label-demo';
import V2FieldDemo, { code as v2FieldDemoCode } from './v2/field-demo';
import V2NumberInputDemo, { code as v2NumberInputDemoCode } from './v2/number-input-demo';
import V2PasswordInputDemo, { code as v2PasswordInputDemoCode } from './v2/password-input-demo';
import V2ToggleDemo, { code as v2ToggleDemoCode } from './v2/toggle-demo';
import V2ScrollAreaDemo, { code as v2ScrollAreaDemoCode } from './v2/scroll-area-demo';
import V2ToolbarDemo, { code as v2ToolbarDemoCode } from './v2/toolbar-demo';
import V2AlertDialogDemo, { code as v2AlertDialogDemoCode } from './v2/alert-dialog-demo';
import V2ListboxDemo, { code as v2ListboxDemoCode } from './v2/listbox-demo';
import V2AutocompleteDemo, { code as v2AutocompleteDemoCode } from './v2/autocomplete-demo';
import V2ComboboxDemo, { code as v2ComboboxDemoCode } from './v2/combobox-demo';
import V2CommandDemo, { code as v2CommandDemoCode } from './v2/command-demo';
import V2HoverCardDemo, { code as v2HoverCardDemoCode } from './v2/hover-card-demo';
import V2MenubarDemo, { code as v2MenubarDemoCode } from './v2/menubar-demo';
import V2MeterDemo, { code as v2MeterDemoCode } from './v2/meter-demo';
import V2TimelineDemo, { code as v2TimelineDemoCode } from './v2/timeline-demo';
import V2ResizableDemo, { code as v2ResizableDemoCode } from './v2/resizable-demo';
import V2FileInputDemo, { code as v2FileInputDemoCode } from './v2/file-input-demo';
import V2ToastDemo, { code as v2ToastDemoCode } from './v2/toast-demo';
import V2CalendarDemo, { code as v2CalendarDemoCode } from './v2/calendar-demo';
import V2DateInputDemo, { code as v2DateInputDemoCode } from './v2/date-input-demo';
import V2TimeInputDemo, { code as v2TimeInputDemoCode } from './v2/time-input-demo';
import V2ColorPickerDemo, { code as v2ColorPickerDemoCode } from './v2/color-picker-demo';
import V2NavigationMenuDemo, { code as v2NavigationMenuDemoCode } from './v2/navigation-menu-demo';
import V2CarouselDemo, { code as v2CarouselDemoCode } from './v2/carousel-demo';
import V2PreferencesDemo, { code as v2PreferencesDemoCode } from './v2/preferences-demo';
import V2TokenInputDemo, { code as v2TokenInputDemoCode } from './v2/token-input-demo';
import V2TriggerMenuDemo, { code as v2TriggerMenuDemoCode } from './v2/trigger-menu-demo';
import V2ImageCropperDemo, { code as v2ImageCropperDemoCode } from './v2/image-cropper-demo';
import V2WaterfallDemo, { code as v2WaterfallDemoCode } from './v2/waterfall-demo';
import V2TreeDemo, { code as v2TreeDemoCode } from './v2/tree-demo';
import V2DatePickerDemo, { code as v2DatePickerDemoCode } from './v2/date-picker-demo';
import V2CheckboxDisabledDemo, { code as v2CheckboxDisabledDemoCode } from './v2/checkbox-disabled-demo';
import V2CheckboxWithLabelDemo, { code as v2CheckboxWithLabelDemoCode } from './v2/checkbox-with-label-demo';
import V2CheckboxWithAdvancedLabelDemo, { code as v2CheckboxWithAdvancedLabelDemoCode } from './v2/checkbox-with-advanced-label-demo';
import V2SwitchDisabledDemo, { code as v2SwitchDisabledDemoCode } from './v2/switch-disabled-demo';
import V2SwitchWithLabelDemo, { code as v2SwitchWithLabelDemoCode } from './v2/switch-with-label-demo';
import V2SwitchWithAdvancedLabelDemo, { code as v2SwitchWithAdvancedLabelDemoCode } from './v2/switch-with-advanced-label-demo';
import V2RadioDisabledDemo, { code as v2RadioDisabledDemoCode } from './v2/radio-disabled-demo';
import V2RadioWithLabelDemo, { code as v2RadioWithLabelDemoCode } from './v2/radio-with-label-demo';
import V2RadioWithAdvancedLabelDemo, { code as v2RadioWithAdvancedLabelDemoCode } from './v2/radio-with-advanced-label-demo';
import V2DividerLineDemo, { code as v2DividerLineDemoCode } from './v2/divider-line-demo';
import V2DividerLineSpacingDemo, { code as v2DividerLineSpacingDemoCode } from './v2/divider-line-spacing-demo';
import V2DividerLineTextDemo, { code as v2DividerLineTextDemoCode } from './v2/divider-line-text-demo';
import V2DividerTextDemo, { code as v2DividerTextDemoCode } from './v2/divider-text-demo';
import V2DividerSolidTextDemo, { code as v2DividerSolidTextDemoCode } from './v2/divider-solid-text-demo';
import V2DividerContentDemo, { code as v2DividerContentDemoCode } from './v2/divider-content-demo';
import V2TooltipLightDemo, { code as v2TooltipLightDemoCode } from './v2/tooltip-light-demo';
import V2TooltipSizeDemo, { code as v2TooltipSizeDemoCode } from './v2/tooltip-size-demo';
import V2TooltipPositionDemo, { code as v2TooltipPositionDemoCode } from './v2/tooltip-position-demo';
import V2TooltipRichContentDemo, { code as v2TooltipRichContentDemoCode } from './v2/tooltip-rich-content-demo';
import V2ButtonGroupSizeDemo, { code as v2ButtonGroupSizeDemoCode } from './v2/button-group-size-demo';
import V2ButtonGroupIconOnlyDemo, { code as v2ButtonGroupIconOnlyDemoCode } from './v2/button-group-icon-only-demo';
import V2PaginationRoundedDemo, { code as v2PaginationRoundedDemoCode } from './v2/pagination-rounded-demo';
import V2PaginationGroupDemo, { code as v2PaginationGroupDemoCode } from './v2/pagination-group-demo';
import V2PaginationLinksDemo, { code as v2PaginationLinksDemoCode } from './v2/pagination-links-demo';
import V2ProgressBarColorDemo, { code as v2ProgressBarColorDemoCode } from './v2/progress-bar-color-demo';
import V2ProgressBarWithLabelDemo, { code as v2ProgressBarWithLabelDemoCode } from './v2/progress-bar-with-label-demo';
import V2ProgressBarAdvancedDemo, { code as v2ProgressBarAdvancedDemoCode } from './v2/progress-bar-advanced-demo';
import V2ProgressCircleSizeDemo, { code as v2ProgressCircleSizeDemoCode } from './v2/progress-circle-size-demo';
import V2ProgressCircleColorDemo, { code as v2ProgressCircleColorDemoCode } from './v2/progress-circle-color-demo';
import V2AvatarColorDemo, { code as v2AvatarColorDemoCode } from './v2/avatar-color-demo';
import V2AvatarSizeDemo, { code as v2AvatarSizeDemoCode } from './v2/avatar-size-demo';
import V2AvatarTextContentDemo, { code as v2AvatarTextContentDemoCode } from './v2/avatar-text-content-demo';
import V2AvatarPlaceholderDemo, { code as v2AvatarPlaceholderDemoCode } from './v2/avatar-placeholder-demo';
import V2TextareaSimpleDemo, { code as v2TextareaSimpleDemoCode } from './v2/textarea-simple-demo';
import V2TextareaWithLabelAndHintDemo, { code as v2TextareaWithLabelAndHintDemoCode } from './v2/textarea-with-label-and-hint-demo';
import V2TextareaHasErrorDemo, { code as v2TextareaHasErrorDemoCode } from './v2/textarea-has-error-demo';
import V2TextareaDisabledDemo, { code as v2TextareaDisabledDemoCode } from './v2/textarea-disabled-demo';
import V2TextareaCharacterCounterDemo, { code as v2TextareaCharacterCounterDemoCode } from './v2/textarea-character-counter-demo';
import V2DigitInputHasErrorDemo, { code as v2DigitInputHasErrorDemoCode } from './v2/digit-input-has-error-demo';
import V2DigitInputDisabledDemo, { code as v2DigitInputDisabledDemoCode } from './v2/digit-input-disabled-demo';
import V2DigitInputSeparatorDemo, { code as v2DigitInputSeparatorDemoCode } from './v2/digit-input-separator-demo';
import V2InputSizeDemo, { code as v2InputSizeDemoCode } from './v2/input-size-demo';
import V2InputWithLabelAndHintDemo, { code as v2InputWithLabelAndHintDemoCode } from './v2/input-with-label-and-hint-demo';
import V2InputHasErrorDemo, { code as v2InputHasErrorDemoCode } from './v2/input-has-error-demo';
import V2InputDisabledDemo, { code as v2InputDisabledDemoCode } from './v2/input-disabled-demo';
import V2InputWithButtonDemo, { code as v2InputWithButtonDemoCode } from './v2/input-with-button-demo';
import V2SliderRangeDemo, { code as v2SliderRangeDemoCode } from './v2/slider-range-demo';
import V2SliderWithValueDemo, { code as v2SliderWithValueDemoCode } from './v2/slider-with-value-demo';
import V2SliderDisabledDemo, { code as v2SliderDisabledDemoCode } from './v2/slider-disabled-demo';
import V2AccordionArrowPositionDemo, { code as v2AccordionArrowPositionDemoCode } from './v2/accordion-arrow-position-demo';
import V2AccordionMultipleDemo, { code as v2AccordionMultipleDemoCode } from './v2/accordion-multiple-demo';
import V2PopoverPositionDemo, { code as v2PopoverPositionDemoCode } from './v2/popover-position-demo';
import V2DialogWithHeaderDemo, { code as v2DialogWithHeaderDemoCode } from './v2/dialog-with-header-demo';
import V2DialogKeyboardShortcutDemo, { code as v2DialogKeyboardShortcutDemoCode } from './v2/dialog-keyboard-shortcut-demo';
import V2DropdownIconsAndShortcutsDemo, { code as v2DropdownIconsAndShortcutsDemoCode } from './v2/dropdown-icons-and-shortcuts-demo';
import V2DropdownFromDataDemo, { code as v2DropdownFromDataDemoCode } from './v2/dropdown-from-data-demo';
import V2SelectFromDataDemo, { code as v2SelectFromDataDemoCode } from './v2/select-from-data-demo';
import V2SelectDisabledDemo, { code as v2SelectDisabledDemoCode } from './v2/select-disabled-demo';
import V2TabsTextOnlyDemo, { code as v2TabsTextOnlyDemoCode } from './v2/tabs-text-only-demo';
import V2TabsDisabledDemo, { code as v2TabsDisabledDemoCode } from './v2/tabs-disabled-demo';
import V2DatePickerRangeDemo, { code as v2DatePickerRangeDemoCode } from './v2/date-picker-range-demo';
import V2DatePickerDisabledDemo, { code as v2DatePickerDisabledDemoCode } from './v2/date-picker-disabled-demo';
import V2SegmentedControlTextOnlyDemo, { code as v2SegmentedControlTextOnlyDemoCode } from './v2/segmented-control-text-only-demo';
import V2SegmentedControlIconOnlyDemo, { code as v2SegmentedControlIconOnlyDemoCode } from './v2/segmented-control-icon-only-demo';
import V2RatingReadOnlyDemo, { code as v2RatingReadOnlyDemoCode } from './v2/rating-read-only-demo';
import V2RatingHalfStepsDemo, { code as v2RatingHalfStepsDemoCode } from './v2/rating-half-steps-demo';
import V2AlertDialogDestructiveDemo, { code as v2AlertDialogDestructiveDemoCode } from './v2/alert-dialog-destructive-demo';
import V2AlertDialogConfirmationDemo, { code as v2AlertDialogConfirmationDemoCode } from './v2/alert-dialog-confirmation-demo';
import V2AutocompleteFromDataDemo, { code as v2AutocompleteFromDataDemoCode } from './v2/autocomplete-from-data-demo';
import V2AutocompleteDisabledDemo, { code as v2AutocompleteDisabledDemoCode } from './v2/autocomplete-disabled-demo';
import V2CalendarRangeDemo, { code as v2CalendarRangeDemoCode } from './v2/calendar-range-demo';
import V2CalendarMultipleDemo, { code as v2CalendarMultipleDemoCode } from './v2/calendar-multiple-demo';
import V2CalendarTwoMonthsDemo, { code as v2CalendarTwoMonthsDemoCode } from './v2/calendar-two-months-demo';
import V2CalendarUnavailableDemo, { code as v2CalendarUnavailableDemoCode } from './v2/calendar-unavailable-demo';
import V2CarouselBasicDemo, { code as v2CarouselBasicDemoCode } from './v2/carousel-basic-demo';
import V2CollapsibleDefaultOpenDemo, { code as v2CollapsibleDefaultOpenDemoCode } from './v2/collapsible-default-open-demo';
import V2CollapsibleDisabledDemo, { code as v2CollapsibleDisabledDemoCode } from './v2/collapsible-disabled-demo';
import V2ComboboxMultipleDemo, { code as v2ComboboxMultipleDemoCode } from './v2/combobox-multiple-demo';
import V2ComboboxFromDataDemo, { code as v2ComboboxFromDataDemoCode } from './v2/combobox-from-data-demo';
import V2DateInputDateAndTimeDemo, { code as v2DateInputDateAndTimeDemoCode } from './v2/date-input-date-and-time-demo';
import V2DateInputDisabledDemo, { code as v2DateInputDisabledDemoCode } from './v2/date-input-disabled-demo';
import V2HoverCardPositionDemo, { code as v2HoverCardPositionDemoCode } from './v2/hover-card-position-demo';
import V2ListboxMultipleDemo, { code as v2ListboxMultipleDemoCode } from './v2/listbox-multiple-demo';
import V2ListboxFromDataDemo, { code as v2ListboxFromDataDemoCode } from './v2/listbox-from-data-demo';
import V2ListboxDisabledDemo, { code as v2ListboxDisabledDemoCode } from './v2/listbox-disabled-demo';
import V2MeterColorDemo, { code as v2MeterColorDemoCode } from './v2/meter-color-demo';
import V2MeterCustomFormatDemo, { code as v2MeterCustomFormatDemoCode } from './v2/meter-custom-format-demo';
import V2NumberInputCurrencyDemo, { code as v2NumberInputCurrencyDemoCode } from './v2/number-input-currency-demo';
import V2NumberInputScrubAreaDemo, { code as v2NumberInputScrubAreaDemoCode } from './v2/number-input-scrub-area-demo';
import V2NumberInputDisabledDemo, { code as v2NumberInputDisabledDemoCode } from './v2/number-input-disabled-demo';
import V2PasswordInputHasErrorDemo, { code as v2PasswordInputHasErrorDemoCode } from './v2/password-input-has-error-demo';
import V2PasswordInputDisabledDemo, { code as v2PasswordInputDisabledDemoCode } from './v2/password-input-disabled-demo';
import V2TimeInput24HourDemo, { code as v2TimeInput24HourDemoCode } from './v2/time-input-24-hour-demo';
import V2TimeInputSecondsDemo, { code as v2TimeInputSecondsDemoCode } from './v2/time-input-seconds-demo';
import V2TimeInputDisabledDemo, { code as v2TimeInputDisabledDemoCode } from './v2/time-input-disabled-demo';
import V2TimelineTitlesOnlyDemo, { code as v2TimelineTitlesOnlyDemoCode } from './v2/timeline-titles-only-demo';
import V2ToggleIconOnlyDemo, { code as v2ToggleIconOnlyDemoCode } from './v2/toggle-icon-only-demo';
import V2ToggleSingleDemo, { code as v2ToggleSingleDemoCode } from './v2/toggle-single-demo';
import V2ToggleDisabledDemo, { code as v2ToggleDisabledDemoCode } from './v2/toggle-disabled-demo';
import V2TreeCheckboxesDemo, { code as v2TreeCheckboxesDemoCode } from './v2/tree-checkboxes-demo';
import V2TreeFromPathsDemo, { code as v2TreeFromPathsDemoCode } from './v2/tree-from-paths-demo';
import V2ResizableVerticalDemo, { code as v2ResizableVerticalDemoCode } from './v2/resizable-vertical-demo';
import V2ResizableCollapsibleDemo, { code as v2ResizableCollapsibleDemoCode } from './v2/resizable-collapsible-demo';
import V2ScrollAreaHorizontalDemo, { code as v2ScrollAreaHorizontalDemoCode } from './v2/scroll-area-horizontal-demo';
import V2FieldHasErrorDemo, { code as v2FieldHasErrorDemoCode } from './v2/field-has-error-demo';
import V2FieldDisabledDemo, { code as v2FieldDisabledDemoCode } from './v2/field-disabled-demo';
import V2LabelRequiredDemo, { code as v2LabelRequiredDemoCode } from './v2/label-required-demo';
import V2LabelOptionalDemo, { code as v2LabelOptionalDemoCode } from './v2/label-optional-demo';
import V2LabelDisabledDemo, { code as v2LabelDisabledDemoCode } from './v2/label-disabled-demo';
import V2MenubarFromDataDemo, { code as v2MenubarFromDataDemoCode } from './v2/menubar-from-data-demo';
import V2CommandInlineDemo, { code as v2CommandInlineDemoCode } from './v2/command-inline-demo';
import V2FileInputSingleDemo, { code as v2FileInputSingleDemoCode } from './v2/file-input-single-demo';
import V2FileInputDisabledDemo, { code as v2FileInputDisabledDemoCode } from './v2/file-input-disabled-demo';
import V2DrawerStartSideDemo, { code as v2DrawerStartSideDemoCode } from './v2/drawer-start-side-demo';
import V2ColorPickerWithPopoverDemo, { code as v2ColorPickerWithPopoverDemoCode } from './v2/color-picker-with-popover-demo';
import V2ColorPickerChannelInputsDemo, { code as v2ColorPickerChannelInputsDemoCode } from './v2/color-picker-channel-inputs-demo';
import TabMenuHorizontalOverflowing, {
  code as tabMenuHorizontalOverflowingCode,
} from './tab-menu-horizontal/tab-menu-horizontal-overflowing';
import TabMenuVerticalDemo, {
  code as tabMenuVerticalDemoCode,
} from './tab-menu-vertical/tab-menu-vertical-demo';
import TabMenuVerticalWithHeading, {
  code as tabMenuVerticalWithHeadingCode,
} from './tab-menu-vertical/tab-menu-vertical-with-heading';
import TabMenuVerticalStyledContainer, {
  code as tabMenuVerticalStyledContainerCode,
} from './tab-menu-vertical/tab-menu-vertical-styled-container';
import DotStepperDemo, {
  code as dotStepperDemoCode,
} from './dot-stepper/dot-stepper-demo';
import DotStepperSize, {
  code as dotStepperSizeCode,
} from './dot-stepper/dot-stepper-size';
import DotStepperWithRadixTabs, {
  code as dotStepperWithRadixTabsCode,
} from './dot-stepper/dot-stepper-with-radix-tabs';
import HorizontalStepperDemo, {
  code as horizontalStepperDemoCode,
} from './horizontal-stepper/horizontal-stepper-demo';
import HorizontalStepperWithRadixTabs, {
  code as horizontalStepperWithRadixTabsCode,
} from './horizontal-stepper/horizontal-stepper-with-radix-tabs';
import PaginationDemo, {
  code as paginationDemoCode,
} from './pagination/pagination-demo';
import PaginationRounded, {
  code as paginationRoundedCode,
} from './pagination/pagination-rounded';
import PaginationGroup, {
  code as paginationGroupCode,
} from './pagination/pagination-group';
import PaginationAsLink, {
  code as paginationAsLinkCode,
} from './pagination/pagination-as-link';
import VerticalStepperDemo, {
  code as verticalStepperDemoCode,
} from './vertical-stepper/vertical-stepper-demo';
import VerticalStepperWithRadixTabs, {
  code as verticalStepperWithRadixTabsCode,
} from './vertical-stepper/vertical-stepper-with-radix-tabs';
import CommandMenuDemo, {
  code as commandMenuDemoCode,
} from './command-menu/command-menu-demo';
import DrawerDemo, { code as drawerDemoCode } from './drawer/drawer-demo';
import DrawerBasic, { code as drawerBasicCode } from './drawer/drawer-basic';
import DropdownDemo, {
  code as dropdownDemoCode,
} from './dropdown/dropdown-demo';
import DropdownSubMenu, {
  code as dropdownSubMenuCode,
} from './dropdown/dropdown-sub-menu';
import ModalDemo, { code as modalDemoCode } from './modal/modal-demo';
import ModalWithHeader, {
  code as modalWithHeaderCode,
} from './modal/modal-with-header';
import PopoverDemo, { code as popoverDemoCode } from './popover/popover-demo';
import PopoverPosition, {
  code as popoverPositionCode,
} from './popover/popover-position';

export const Index: Record<
  string,
  {
    component: ComponentType;
    code: string;
  }
> = {
  'button-demo': {
    component: ButtonDemo,
    code: buttonDemoCode,
  },
  'button-primary': {
    component: ButtonPrimary,
    code: buttonPrimaryCode,
  },
  'button-neutral': {
    component: ButtonNeutral,
    code: buttonNeutralCode,
  },
  'button-error': {
    component: ButtonError,
    code: buttonErrorCode,
  },
  'button-size': {
    component: ButtonSize,
    code: buttonSizeCode,
  },
  'button-disabled': {
    component: ButtonDisabled,
    code: buttonDisabledCode,
  },
  'button-with-icon': {
    component: ButtonWithIcon,
    code: buttonWithIconCode,
  },
  'button-full-width': {
    component: ButtonFullWidth,
    code: buttonFullWidthCode,
  },
  'button-as-child': {
    component: ButtonAsChild,
    code: buttonAsChildCode,
  },
  'button-composition': {
    component: ButtonComposition,
    code: buttonCompositionCode,
  },
  'button-group-demo': {
    component: ButtonGroupDemo,
    code: buttonGroupDemoCode,
  },
  'button-group-size': {
    component: ButtonGroupSize,
    code: buttonGroupSizeCode,
  },
  'button-group-toggle-group': {
    component: ButtonGroupToggleGroup,
    code: buttonGroupToggleGroupCode,
  },
  'compact-button-demo': {
    component: CompactButtonDemo,
    code: compactButtonDemoCode,
  },
  'compact-button-stroke': {
    component: CompactButtonStroke,
    code: compactButtonStrokeCode,
  },
  'compact-button-ghost': {
    component: CompactButtonGhost,
    code: compactButtonGhostCode,
  },
  'compact-button-white': {
    component: CompactButtonWhite,
    code: compactButtonWhiteCode,
  },
  'compact-button-modifiable': {
    component: CompactButtonModifiable,
    code: compactButtonModifiableCode,
  },
  'compact-button-size': {
    component: CompactButtonSize,
    code: compactButtonSizeCode,
  },
  'compact-button-full-radius': {
    component: CompactButtonFullRadius,
    code: compactButtonFullRadiusCode,
  },
  'compact-button-disabled': {
    component: CompactButtonDisabled,
    code: compactButtonDisabledCode,
  },
  'compact-button-as-child': {
    component: CompactButtonAsChild,
    code: compactButtonAsChildCode,
  },
  'compact-button-composition': {
    component: CompactButtonComposition,
    code: compactButtonCompositionCode,
  },
  'fancy-button-demo': {
    component: FancyButtonDemo,
    code: fancyButtonDemoCode,
  },
  'fancy-button-neutral': {
    component: FancyButtonNeutral,
    code: fancyButtonNeutralCode,
  },
  'fancy-button-primary': {
    component: FancyButtonPrimary,
    code: fancyButtonPrimaryCode,
  },
  'fancy-button-destructive': {
    component: FancyButtonDestructive,
    code: fancyButtonDestructiveCode,
  },
  'fancy-button-basic': {
    component: FancyButtonBasic,
    code: fancyButtonBasicCode,
  },
  'fancy-button-with-icon': {
    component: FancyButtonWithIcon,
    code: fancyButtonWithIconCode,
  },
  'fancy-button-size': {
    component: FancyButtonSize,
    code: fancyButtonSizeCode,
  },
  'fancy-button-disabled': {
    component: FancyButtonDisabled,
    code: fancyButtonDisabledCode,
  },
  'fancy-button-as-child': {
    component: FancyButtonAsChild,
    code: fancyButtonAsChildCode,
  },
  'fancy-button-composition': {
    component: FancyButtonComposition,
    code: fancyButtonCompositionCode,
  },
  'link-button-demo': {
    component: LinkButtonDemo,
    code: linkButtonDemoCode,
  },
  'link-button-gray': {
    component: LinkButtonGray,
    code: linkButtonGrayCode,
  },
  'link-button-black': {
    component: LinkButtonBlack,
    code: linkButtonBlackCode,
  },
  'link-button-primary': {
    component: LinkButtonPrimary,
    code: linkButtonPrimaryCode,
  },
  'link-button-error': {
    component: LinkButtonError,
    code: linkButtonErrorCode,
  },
  'link-button-modifiable': {
    component: LinkButtonModifiable,
    code: linkButtonModifiableCode,
  },
  'link-button-size': {
    component: LinkButtonSize,
    code: linkButtonSizeCode,
  },
  'link-button-underline': {
    component: LinkButtonUnderline,
    code: linkButtonUnderlineCode,
  },
  'link-button-with-icon': {
    component: LinkButtonWithIcon,
    code: linkButtonWithIconCode,
  },
  'link-button-disabled': {
    component: LinkButtonDisabled,
    code: linkButtonDisabledCode,
  },
  'link-button-as-child': {
    component: LinkButtonAsChild,
    code: linkButtonAsChildCode,
  },
  'link-button-composition': {
    component: LinkButtonComposition,
    code: linkButtonCompositionCode,
  },
  'avatar-group-demo': {
    component: AvatarGroupDemo,
    code: avatarGroupDemoCode,
  },
  'avatar-group-size': {
    component: AvatarGroupSize,
    code: avatarGroupSizeCode,
  },
  'avatar-group-compact-demo': {
    component: AvatarGroupCompactDemo,
    code: avatarGroupCompactDemoCode,
  },
  'avatar-group-compact-stroke': {
    component: AvatarGroupCompactStroke,
    code: avatarGroupCompactStrokeCode,
  },
  'avatar-group-compact-size': {
    component: AvatarGroupCompactSize,
    code: avatarGroupCompactSizeCode,
  },
  'avatar-demo': {
    component: AvatarDemo,
    code: avatarDemoCode,
  },
  'avatar-color': {
    component: AvatarColor,
    code: avatarColorCode,
  },
  'avatar-size': {
    component: AvatarSize,
    code: avatarSizeCode,
  },
  'avatar-text-content': {
    component: AvatarTextContent,
    code: avatarTextContentCode,
  },
  'avatar-placeholder': {
    component: AvatarPlaceholder,
    code: avatarPlaceholderCode,
  },
  'avatar-status': {
    component: AvatarStatus,
    code: avatarStatusCode,
  },
  'avatar-notification': {
    component: AvatarNotification,
    code: avatarNotificationCode,
  },
  'avatar-brand-logo': {
    component: AvatarBrandLogo,
    code: avatarBrandLogoCode,
  },
  'avatar-indicator-custom-svg': {
    component: AvatarIndicatorCustomSvg,
    code: avatarIndicatorCustomSvgCode,
  },
  'avatar-as-link': {
    component: AvatarAsLink,
    code: avatarAsLinkCode,
  },
  'avatar-as-next-image': {
    component: AvatarAsNextImage,
    code: avatarAsNextImageCode,
  },
  'avatar-composition': {
    component: AvatarComposition,
    code: avatarCompositionCode,
  },
  'badge-demo': {
    component: BadgeDemo,
    code: badgeDemoCode,
  },
  'badge-filled': {
    component: BadgeFilled,
    code: badgeFilledCode,
  },
  'badge-light': {
    component: BadgeLight,
    code: badgeLightCode,
  },
  'badge-lighter': {
    component: BadgeLighter,
    code: badgeLighterCode,
  },
  'badge-stroke': {
    component: BadgeStroke,
    code: badgeStrokeCode,
  },
  'badge-colors': {
    component: BadgeColors,
    code: badgeColorsCode,
  },
  'badge-size': {
    component: BadgeSize,
    code: badgeSizeCode,
  },
  'badge-square': {
    component: BadgeSquare,
    code: badgeSquareCode,
  },
  'badge-with-icon': {
    component: BadgeWithIcon,
    code: badgeWithIconCode,
  },
  'badge-with-dot': {
    component: BadgeWithDot,
    code: badgeWithDotCode,
  },
  'badge-disabled': {
    component: BadgeDisabled,
    code: badgeDisabledCode,
  },
  'badge-as-child': {
    component: BadgeAsChild,
    code: badgeAsChildCode,
  },
  'banner-demo': {
    component: BannerDemo,
    code: bannerDemoCode,
  },
  'banner-error': {
    component: BannerError,
    code: bannerErrorCode,
  },
  'banner-warning': {
    component: BannerWarning,
    code: bannerWarningCode,
  },
  'banner-success': {
    component: BannerSuccess,
    code: bannerSuccessCode,
  },
  'banner-information': {
    component: BannerInformation,
    code: bannerInformationCode,
  },
  'banner-feature': {
    component: BannerFeature,
    code: bannerFeatureCode,
  },
  'data-table-row-selection': {
    component: DataTableRowSelection,
    code: dataTableRowSelectionCode,
  },
  'divider-demo': {
    component: DividerDemo,
    code: dividerDemoCode,
  },
  'divider-line': {
    component: DividerLine,
    code: dividerLineCode,
  },
  'divider-line-spacing': {
    component: DividerLineSpacing,
    code: dividerLineSpacingCode,
  },
  'divider-line-text': {
    component: DividerLineText,
    code: dividerLineTextCode,
  },
  'divider-text': {
    component: DividerText,
    code: dividerTextCode,
  },
  'divider-solid-text': {
    component: DividerSolidText,
    code: dividerSolidTextCode,
  },
  'divider-content': {
    component: DividerContent,
    code: dividerContentCode,
  },
  'kbd-demo': {
    component: KbdDemo,
    code: kbdDemoCode,
  },
  'progress-bar-demo': {
    component: ProgressBarDemo,
    code: progressBarDemoCode,
  },
  'progress-bar-color': {
    component: ProgressBarColor,
    code: progressBarColorCode,
  },
  'progress-bar-with-label': {
    component: ProgressBarWithLabel,
    code: progressBarWithLabelCode,
  },
  'progress-bar-advanced': {
    component: ProgressBarAdvanced,
    code: progressBarAdvancedCode,
  },
  'progress-circle-demo': {
    component: ProgressCircleDemo,
    code: progressCircleDemoCode,
  },
  'progress-circle-size': {
    component: ProgressCircleSize,
    code: progressCircleSizeCode,
  },
  'rating-review': {
    component: RatingReview,
    code: ratingReviewCode,
  },
  'rating-review-with-label': {
    component: RatingReviewWithLabel,
    code: ratingReviewWithLabelCode,
  },
  'rating-cell': {
    component: RatingCell,
    code: ratingCellCode,
  },
  'rating-bar-star': {
    component: RatingBarStar,
    code: ratingBarStarCode,
  },
  'rating-bar-heart': {
    component: RatingBarHeart,
    code: ratingBarHeartCode,
  },
  'rating-bar-single-selectable': {
    component: RatingBarSingleSelectable,
    code: ratingBarSingleSelectableCode,
  },
  'rating-bar-with-textarea': {
    component: RatingBarWithTextarea,
    code: ratingBarWithTextareaCode,
  },
  'status-badge-demo': {
    component: StatusBadgeDemo,
    code: statusBadgeDemoCode,
  },
  'status-badge-disabled': {
    component: StatusBadgeDisabled,
    code: statusBadgeDisabledCode,
  },
  'status-badge-completed': {
    component: StatusBadgeCompleted,
    code: statusBadgeCompletedCode,
  },
  'status-badge-failed': {
    component: StatusBadgeFailed,
    code: statusBadgeFailedCode,
  },
  'status-badge-pending': {
    component: StatusBadgePending,
    code: statusBadgePendingCode,
  },
  'status-badge-as-child': {
    component: StatusBadgeAsChild,
    code: statusBadgeAsChildCode,
  },
  'tag-demo': {
    component: TagDemo,
    code: tagDemoCode,
  },
  'tag-stroke': {
    component: TagStroke,
    code: tagStrokeCode,
  },
  'tag-gray': {
    component: TagGray,
    code: tagGrayCode,
  },
  'tag-disabled': {
    component: TagDisabled,
    code: tagDisabledCode,
  },
  'tag-with-image': {
    component: TagWithImage,
    code: tagWithImageCode,
  },
  'tag-with-avatar': {
    component: TagWithAvatar,
    code: tagWithAvatarCode,
  },
  'tag-dismissable': {
    component: TagDismissable,
    code: tagDismissableCode,
  },
  'alert-demo': {
    component: AlertDemo,
    code: alertDemoCode,
  },
  'alert-filled': {
    component: AlertFilled,
    code: alertFilledCode,
  },
  'alert-light': {
    component: AlertLight,
    code: alertLightCode,
  },
  'alert-lighter': {
    component: AlertLighter,
    code: alertLighterCode,
  },
  'alert-stroke': {
    component: AlertStroke,
    code: alertStrokeCode,
  },
  'alert-size-xsmall': {
    component: AlertSizeXsmall,
    code: alertSizeXsmallCode,
  },
  'alert-size-small': {
    component: AlertSizeSmall,
    code: alertSizeSmallCode,
  },
  'alert-size-large': {
    component: AlertSizeLarge,
    code: alertSizeLargeCode,
  },
  'notification-demo': {
    component: NotificationDemo,
    code: notificationDemoCode,
  },
  'notification-variants': {
    component: NotificationVariants,
    code: notificationVariantsCode,
  },
  'notification-with-action': {
    component: NotificationWithAction,
    code: notificationWithActionCode,
  },
  'notification-with-link': {
    component: NotificationWithLink,
    code: notificationWithLinkCode,
  },
  'notification-with-secondary-action': {
    component: NotificationWithSecondaryAction,
    code: notificationWithSecondaryActionCode,
  },
  'toast-demo': {
    component: ToastDemo,
    code: toastDemoCode,
  },
  'toast-non-dismissable': {
    component: ToastNonDismissable,
    code: toastNonDismissableCode,
  },
  'toast-sonner-options': {
    component: ToastSonnerOptions,
    code: toastSonnerOptionsCode,
  },
  'tooltip-demo': {
    component: TooltipDemo,
    code: tooltipDemoCode,
  },
  'tooltip-light': {
    component: TooltipLight,
    code: tooltipLightCode,
  },
  'tooltip-size': {
    component: TooltipSize,
    code: tooltipSizeCode,
  },
  'tooltip-position': {
    component: TooltipPosition,
    code: tooltipPositionCode,
  },
  'tooltip-html-content': {
    component: TooltipHtmlContent,
    code: tooltipHtmlContentCode,
  },
  'checkbox-demo': {
    component: CheckboxDemo,
    code: checkboxDemoCode,
  },
  'checkbox-disabled': {
    component: CheckboxDisabled,
    code: checkboxDisabledCode,
  },
  'checkbox-with-label': {
    component: CheckboxWithLabel,
    code: checkboxWithLabelCode,
  },
  'checkbox-with-advanced-label': {
    component: CheckboxWithAdvancedLabel,
    code: checkboxWithAdvancedLabelCode,
  },
  'color-picker-demo': {
    component: ColorPickerDemo,
    code: colorPickerDemoCode,
  },
  'color-picker-with-popover': {
    component: ColorPickerWithPopover,
    code: colorPickerWithPopoverCode,
  },
  'datepicker-demo': {
    component: DatepickerDemo,
    code: datepickerDemoCode,
  },
  'datepicker-popover': {
    component: DatepickerPopover,
    code: datepickerPopoverCode,
  },
  'datepicker-approval': {
    component: DatepickerApproval,
    code: datepickerApprovalCode,
  },
  'datepicker-range': {
    component: DatepickerRange,
    code: datepickerRangeCode,
  },
  'digit-input-demo': {
    component: DigitInputDemo,
    code: digitInputDemoCode,
  },
  'digit-input-has-error': {
    component: DigitInputHasError,
    code: digitInputHasErrorCode,
  },
  'digit-input-disabled': {
    component: DigitInputDisabled,
    code: digitInputDisabledCode,
  },
  'digit-input-square': {
    component: DigitInputSquare,
    code: digitInputSquareCode,
  },
  'file-upload-demo': {
    component: FileUploadDemo,
    code: fileUploadDemoCode,
  },
  'file-format-icon-demo': {
    component: FileFormatIconDemo,
    code: fileFormatIconDemoCode,
  },
  'hint-demo': {
    component: HintDemo,
    code: hintDemoCode,
  },
  'hint-disabled': {
    component: HintDisabled,
    code: hintDisabledCode,
  },
  'hint-has-error': {
    component: HintHasError,
    code: hintHasErrorCode,
  },
  'input-demo': {
    component: InputDemo,
    code: inputDemoCode,
  },
  'input-icon': {
    component: InputIcon,
    code: inputIconCode,
  },
  'input-size': {
    component: InputSize,
    code: inputSizeCode,
  },
  'input-affix': {
    component: InputAffix,
    code: inputAffixCode,
  },
  'input-inline-affix': {
    component: InputInlineAffix,
    code: inputInlineAffixCode,
  },
  'input-with-label-and-hint': {
    component: InputWithLabelAndHint,
    code: inputWithLabelAndHintCode,
  },
  'input-with-kbd': {
    component: InputWithKbd,
    code: inputWithKbdCode,
  },
  'input-password': {
    component: InputPassword,
    code: inputPasswordCode,
  },
  'input-password-with-levels': {
    component: InputPasswordWithLevels,
    code: inputPasswordWithLevelsCode,
  },
  'input-disabled': {
    component: InputDisabled,
    code: inputDisabledCode,
  },
  'input-has-error': {
    component: InputHasError,
    code: inputHasErrorCode,
  },
  'input-with-button': {
    component: InputWithButton,
    code: inputWithButtonCode,
  },
  'input-payment': {
    component: InputPayment,
    code: inputPaymentCode,
  },
  'input-with-select': {
    component: InputWithSelect,
    code: inputWithSelectCode,
  },
  'input-with-inline-select': {
    component: InputWithInlineSelect,
    code: inputWithInlineSelectCode,
  },
  'input-with-tags': {
    component: InputWithTags,
    code: inputWithTagsCode,
  },
  'input-date-react-aria': {
    component: InputDateReactAria,
    code: inputDateReactAriaCode,
  },
  'input-counter-react-aria': {
    component: InputCounterReactAria,
    code: inputCounterReactAriaCode,
  },
  'input-composition': {
    component: InputComposition,
    code: inputCompositionCode,
  },
  'label-demo': {
    component: LabelDemo,
    code: labelDemoCode,
  },
  'radio-demo': {
    component: RadioDemo,
    code: radioDemoCode,
  },
  'radio-disabled': {
    component: RadioDisabled,
    code: radioDisabledCode,
  },
  'radio-with-label': {
    component: RadioWithLabel,
    code: radioWithLabelCode,
  },
  'radio-with-advanced-label': {
    component: RadioWithAdvancedLabel,
    code: radioWithAdvancedLabelCode,
  },
  'select-demo': {
    component: SelectDemo,
    code: selectDemoCode,
  },
  'select-with-label-and-hint': {
    component: SelectWithLabelAndHint,
    code: selectWithLabelAndHintCode,
  },
  'select-icons': {
    component: SelectIcons,
    code: selectIconsCode,
  },
  'select-size': {
    component: SelectSize,
    code: selectSizeCode,
  },
  'select-country': {
    component: SelectCountry,
    code: selectCountryCode,
  },
  'select-payment-method': {
    component: SelectPaymentMethod,
    code: selectPaymentMethodCode,
  },
  'select-user': {
    component: SelectUser,
    code: selectUserCode,
  },
  'select-disabled': {
    component: SelectDisabled,
    code: selectDisabledCode,
  },
  'select-compact-paging': {
    component: SelectCompactPaging,
    code: selectCompactPagingCode,
  },
  'select-compact-country': {
    component: SelectCompactCountry,
    code: selectCompactCountryCode,
  },
  'select-compact-size': {
    component: SelectCompactSize,
    code: selectCompactSizeCode,
  },
  'select-inline-country': {
    component: SelectInlineCountry,
    code: selectInlineCountryCode,
  },
  'select-inline-with-input': {
    component: SelectInlineWithInput,
    code: selectInlineWithInputCode,
  },
  'select-compact-for-input-with-input': {
    component: SelectCompactForInputWithInput,
    code: selectCompactForInputWithInputCode,
  },
  'select-compact-for-input-size': {
    component: SelectCompactForInputSize,
    code: selectCompactForInputSizeCode,
  },
  'slider-demo': {
    component: SliderDemo,
    code: sliderDemoCode,
  },
  'slider-range': {
    component: SliderRange,
    code: sliderRangeCode,
  },
  'slider-with-tooltip': {
    component: SliderWithTooltip,
    code: sliderWithTooltipCode,
  },
  'switch-demo': {
    component: SwitchDemo,
    code: switchDemoCode,
  },
  'switch-disabled': {
    component: SwitchDisabled,
    code: switchDisabledCode,
  },
  'switch-with-label': {
    component: SwitchWithLabel,
    code: switchWithLabelCode,
  },
  'switch-with-advanced-label': {
    component: SwitchWithAdvancedLabel,
    code: switchWithAdvancedLabelCode,
  },
  'textarea-demo': {
    component: TextareaDemo,
    code: textareaDemoCode,
  },
  'textarea-interactive-counter': {
    component: TextareaInteractiveCounter,
    code: textareaInteractiveCounterCode,
  },
  'textarea-has-error': {
    component: TextareaHasError,
    code: textareaHasErrorCode,
  },
  'textarea-with-label-and-hint': {
    component: TextareaWithLabelAndHint,
    code: textareaWithLabelAndHintCode,
  },
  'textarea-disabled': {
    component: TextareaDisabled,
    code: textareaDisabledCode,
  },
  'textarea-simple': {
    component: TextareaSimple,
    code: textareaSimpleCode,
  },
  'textarea-simple-resize': {
    component: TextareaSimpleResize,
    code: textareaSimpleResizeCode,
  },
  'textarea-simple-has-error': {
    component: TextareaSimpleHasError,
    code: textareaSimpleHasErrorCode,
  },
  'textarea-simple-disabled': {
    component: TextareaSimpleDisabled,
    code: textareaSimpleDisabledCode,
  },
  'accordion-demo': {
    component: AccordionDemo,
    code: accordionDemoCode,
  },
  'accordion-arrow-position': {
    component: AccordionArrowPosition,
    code: accordionArrowPositionCode,
  },
  'breadcrumb-demo': {
    component: BreadcrumbDemo,
    code: breadcrumbDemoCode,
  },
  'breadcrumb-as-link': {
    component: BreadcrumbAsLink,
    code: breadcrumbAsLinkCode,
  },
  'breadcrumb-slash-separator': {
    component: BreadcrumbSlashSeparator,
    code: breadcrumbSlashSeparatorCode,
  },
  'segmented-control-demo': {
    component: SegmentedControlDemo,
    code: segmentedControlDemoCode,
  },
  'segmented-control-rounded': {
    component: SegmentedControlRounded,
    code: segmentedControlRoundedCode,
  },
  'tab-menu-horizontal-demo': {
    component: TabMenuHorizontalDemo,
    code: tabMenuHorizontalDemoCode,
  },
  'tabs-demo': {
    component: TabsDemo,
    code: tabsDemoCode,
  },
  'v2-select-demo': {
    component: V2SelectDemo,
    code: v2SelectDemoCode,
  },
  'v2-switch-demo': {
    component: V2SwitchDemo,
    code: v2SwitchDemoCode,
  },
  'v2-checkbox-demo': {
    component: V2CheckboxDemo,
    code: v2CheckboxDemoCode,
  },
  'v2-radio-demo': {
    component: V2RadioDemo,
    code: v2RadioDemoCode,
  },
  'v2-slider-demo': {
    component: V2SliderDemo,
    code: v2SliderDemoCode,
  },
  'v2-input-demo': {
    component: V2InputDemo,
    code: v2InputDemoCode,
  },
  'v2-textarea-demo': {
    component: V2TextareaDemo,
    code: v2TextareaDemoCode,
  },
  'v2-tooltip-demo': {
    component: V2TooltipDemo,
    code: v2TooltipDemoCode,
  },
  'v2-popover-demo': {
    component: V2PopoverDemo,
    code: v2PopoverDemoCode,
  },
  'v2-dialog-demo': {
    component: V2DialogDemo,
    code: v2DialogDemoCode,
  },
  'v2-dropdown-demo': {
    component: V2DropdownDemo,
    code: v2DropdownDemoCode,
  },
  'v2-input-clear-demo': {
    component: V2InputClearDemo,
    code: v2InputClearDemoCode,
  },
  'v2-combobox-groups-demo': {
    component: V2ComboboxGroupsDemo,
    code: v2ComboboxGroupsDemoCode,
  },
  'v2-autocomplete-groups-demo': {
    component: V2AutocompleteGroupsDemo,
    code: v2AutocompleteGroupsDemoCode,
  },
  'v2-dropdown-options-demo': {
    component: V2DropdownOptionsDemo,
    code: v2DropdownOptionsDemoCode,
  },
  'v2-select-search-demo': {
    component: V2SelectSearchDemo,
    code: v2SelectSearchDemoCode,
  },
  'v2-checkbox-group-demo': {
    component: V2CheckboxGroupDemo,
    code: v2CheckboxGroupDemoCode,
  },
  'v2-drawer-demo': {
    component: V2DrawerDemo,
    code: v2DrawerDemoCode,
  },
  'v2-accordion-demo': {
    component: V2AccordionDemo,
    code: v2AccordionDemoCode,
  },
  'v2-button-demo': {
    component: V2ButtonDemo,
    code: v2ButtonDemoCode,
  },
  'v2-button-composition-demo': {
    component: V2ButtonCompositionDemo,
    code: v2ButtonCompositionDemoCode,
  },
  'v2-button-retry-demo': {
    component: V2ButtonRetryDemo,
    code: v2ButtonRetryDemoCode,
  },
  'v2-button-link-demo': {
    component: V2ButtonLinkDemo,
    code: v2ButtonLinkDemoCode,
  },
  'v2-button-full-width-demo': {
    component: V2ButtonFullWidthDemo,
    code: v2ButtonFullWidthDemoCode,
  },
  'v2-button-with-icon-demo': {
    component: V2ButtonWithIconDemo,
    code: v2ButtonWithIconDemoCode,
  },
  'v2-button-disabled-demo': {
    component: V2ButtonDisabledDemo,
    code: v2ButtonDisabledDemoCode,
  },
  'v2-button-size-demo': {
    component: V2ButtonSizeDemo,
    code: v2ButtonSizeDemoCode,
  },
  'v2-button-error-demo': {
    component: V2ButtonErrorDemo,
    code: v2ButtonErrorDemoCode,
  },
  'v2-button-neutral-demo': {
    component: V2ButtonNeutralDemo,
    code: v2ButtonNeutralDemoCode,
  },
  'v2-button-primary-demo': {
    component: V2ButtonPrimaryDemo,
    code: v2ButtonPrimaryDemoCode,
  },
  'v2-button-pending-demo': {
    component: V2ButtonPendingDemo,
    code: v2ButtonPendingDemoCode,
  },
  'v2-button-group-demo': {
    component: V2ButtonGroupDemo,
    code: v2ButtonGroupDemoCode,
  },
  'v2-segmented-control-demo': {
    component: V2SegmentedControlDemo,
    code: v2SegmentedControlDemoCode,
  },
  'v2-digit-input-demo': {
    component: V2DigitInputDemo,
    code: v2DigitInputDemoCode,
  },
  'v2-progress-bar-demo': {
    component: V2ProgressBarDemo,
    code: v2ProgressBarDemoCode,
  },
  'v2-pagination-demo': {
    component: V2PaginationDemo,
    code: v2PaginationDemoCode,
  },
  'v2-progress-circle-demo': {
    component: V2ProgressCircleDemo,
    code: v2ProgressCircleDemoCode,
  },
  'v2-avatar-demo': {
    component: V2AvatarDemo,
    code: v2AvatarDemoCode,
  },
  'v2-rating-demo': {
    component: V2RatingDemo,
    code: v2RatingDemoCode,
  },
  'v2-divider-demo': {
    component: V2DividerDemo,
    code: v2DividerDemoCode,
  },
  'v2-collapsible-demo': {
    component: V2CollapsibleDemo,
    code: v2CollapsibleDemoCode,
  },
  'v2-date-picker-demo': {
    component: V2DatePickerDemo,
    code: v2DatePickerDemoCode,
  },
  'v2-tree-demo': {
    component: V2TreeDemo,
    code: v2TreeDemoCode,
  },
  'v2-token-input-demo': { component: V2TokenInputDemo, code: v2TokenInputDemoCode },
  'v2-image-cropper-demo': { component: V2ImageCropperDemo, code: v2ImageCropperDemoCode },
  'v2-waterfall-demo': { component: V2WaterfallDemo, code: v2WaterfallDemoCode },
  'v2-trigger-menu-demo': { component: V2TriggerMenuDemo, code: v2TriggerMenuDemoCode },
  'v2-preferences-demo': {
    component: V2PreferencesDemo,
    code: v2PreferencesDemoCode,
  },
  'v2-carousel-demo': {
    component: V2CarouselDemo,
    code: v2CarouselDemoCode,
  },
  'v2-navigation-menu-demo': {
    component: V2NavigationMenuDemo,
    code: v2NavigationMenuDemoCode,
  },
  'v2-color-picker-demo': {
    component: V2ColorPickerDemo,
    code: v2ColorPickerDemoCode,
  },
  'v2-time-input-demo': {
    component: V2TimeInputDemo,
    code: v2TimeInputDemoCode,
  },
  'v2-date-input-demo': {
    component: V2DateInputDemo,
    code: v2DateInputDemoCode,
  },
  'v2-calendar-demo': {
    component: V2CalendarDemo,
    code: v2CalendarDemoCode,
  },
  'v2-toast-demo': {
    component: V2ToastDemo,
    code: v2ToastDemoCode,
  },
  'v2-file-input-demo': {
    component: V2FileInputDemo,
    code: v2FileInputDemoCode,
  },
  'v2-resizable-demo': {
    component: V2ResizableDemo,
    code: v2ResizableDemoCode,
  },
  'v2-timeline-demo': {
    component: V2TimelineDemo,
    code: v2TimelineDemoCode,
  },
  'v2-meter-demo': {
    component: V2MeterDemo,
    code: v2MeterDemoCode,
  },
  'v2-menubar-demo': {
    component: V2MenubarDemo,
    code: v2MenubarDemoCode,
  },
  'v2-hover-card-demo': {
    component: V2HoverCardDemo,
    code: v2HoverCardDemoCode,
  },
  'v2-command-demo': {
    component: V2CommandDemo,
    code: v2CommandDemoCode,
  },
  'v2-combobox-demo': {
    component: V2ComboboxDemo,
    code: v2ComboboxDemoCode,
  },
  'v2-autocomplete-demo': {
    component: V2AutocompleteDemo,
    code: v2AutocompleteDemoCode,
  },
  'v2-listbox-demo': {
    component: V2ListboxDemo,
    code: v2ListboxDemoCode,
  },
  'v2-alert-dialog-demo': {
    component: V2AlertDialogDemo,
    code: v2AlertDialogDemoCode,
  },
  'v2-toolbar-demo': {
    component: V2ToolbarDemo,
    code: v2ToolbarDemoCode,
  },
  'v2-scroll-area-demo': {
    component: V2ScrollAreaDemo,
    code: v2ScrollAreaDemoCode,
  },
  'v2-toggle-demo': {
    component: V2ToggleDemo,
    code: v2ToggleDemoCode,
  },
  'v2-password-input-demo': {
    component: V2PasswordInputDemo,
    code: v2PasswordInputDemoCode,
  },
  'v2-number-input-demo': {
    component: V2NumberInputDemo,
    code: v2NumberInputDemoCode,
  },
  'v2-field-demo': {
    component: V2FieldDemo,
    code: v2FieldDemoCode,
  },
  'v2-label-demo': {
    component: V2LabelDemo,
    code: v2LabelDemoCode,
  },
  'v2-checkbox-disabled-demo': {
    component: V2CheckboxDisabledDemo,
    code: v2CheckboxDisabledDemoCode,
  },
  'v2-checkbox-with-label-demo': {
    component: V2CheckboxWithLabelDemo,
    code: v2CheckboxWithLabelDemoCode,
  },
  'v2-checkbox-with-advanced-label-demo': {
    component: V2CheckboxWithAdvancedLabelDemo,
    code: v2CheckboxWithAdvancedLabelDemoCode,
  },
  'v2-switch-disabled-demo': {
    component: V2SwitchDisabledDemo,
    code: v2SwitchDisabledDemoCode,
  },
  'v2-switch-with-label-demo': {
    component: V2SwitchWithLabelDemo,
    code: v2SwitchWithLabelDemoCode,
  },
  'v2-switch-with-advanced-label-demo': {
    component: V2SwitchWithAdvancedLabelDemo,
    code: v2SwitchWithAdvancedLabelDemoCode,
  },
  'v2-radio-disabled-demo': {
    component: V2RadioDisabledDemo,
    code: v2RadioDisabledDemoCode,
  },
  'v2-radio-with-label-demo': {
    component: V2RadioWithLabelDemo,
    code: v2RadioWithLabelDemoCode,
  },
  'v2-radio-with-advanced-label-demo': {
    component: V2RadioWithAdvancedLabelDemo,
    code: v2RadioWithAdvancedLabelDemoCode,
  },
  'v2-divider-line-demo': {
    component: V2DividerLineDemo,
    code: v2DividerLineDemoCode,
  },
  'v2-divider-line-spacing-demo': {
    component: V2DividerLineSpacingDemo,
    code: v2DividerLineSpacingDemoCode,
  },
  'v2-divider-line-text-demo': {
    component: V2DividerLineTextDemo,
    code: v2DividerLineTextDemoCode,
  },
  'v2-divider-text-demo': {
    component: V2DividerTextDemo,
    code: v2DividerTextDemoCode,
  },
  'v2-divider-solid-text-demo': {
    component: V2DividerSolidTextDemo,
    code: v2DividerSolidTextDemoCode,
  },
  'v2-divider-content-demo': {
    component: V2DividerContentDemo,
    code: v2DividerContentDemoCode,
  },
  'v2-tooltip-light-demo': {
    component: V2TooltipLightDemo,
    code: v2TooltipLightDemoCode,
  },
  'v2-tooltip-size-demo': {
    component: V2TooltipSizeDemo,
    code: v2TooltipSizeDemoCode,
  },
  'v2-tooltip-position-demo': {
    component: V2TooltipPositionDemo,
    code: v2TooltipPositionDemoCode,
  },
  'v2-tooltip-rich-content-demo': {
    component: V2TooltipRichContentDemo,
    code: v2TooltipRichContentDemoCode,
  },
  'v2-button-group-size-demo': {
    component: V2ButtonGroupSizeDemo,
    code: v2ButtonGroupSizeDemoCode,
  },
  'v2-button-group-icon-only-demo': {
    component: V2ButtonGroupIconOnlyDemo,
    code: v2ButtonGroupIconOnlyDemoCode,
  },
  'v2-pagination-rounded-demo': {
    component: V2PaginationRoundedDemo,
    code: v2PaginationRoundedDemoCode,
  },
  'v2-pagination-group-demo': {
    component: V2PaginationGroupDemo,
    code: v2PaginationGroupDemoCode,
  },
  'v2-pagination-links-demo': {
    component: V2PaginationLinksDemo,
    code: v2PaginationLinksDemoCode,
  },
  'v2-progress-bar-color-demo': {
    component: V2ProgressBarColorDemo,
    code: v2ProgressBarColorDemoCode,
  },
  'v2-progress-bar-with-label-demo': {
    component: V2ProgressBarWithLabelDemo,
    code: v2ProgressBarWithLabelDemoCode,
  },
  'v2-progress-bar-advanced-demo': {
    component: V2ProgressBarAdvancedDemo,
    code: v2ProgressBarAdvancedDemoCode,
  },
  'v2-progress-circle-size-demo': {
    component: V2ProgressCircleSizeDemo,
    code: v2ProgressCircleSizeDemoCode,
  },
  'v2-progress-circle-color-demo': {
    component: V2ProgressCircleColorDemo,
    code: v2ProgressCircleColorDemoCode,
  },
  'v2-avatar-color-demo': {
    component: V2AvatarColorDemo,
    code: v2AvatarColorDemoCode,
  },
  'v2-avatar-size-demo': {
    component: V2AvatarSizeDemo,
    code: v2AvatarSizeDemoCode,
  },
  'v2-avatar-text-content-demo': {
    component: V2AvatarTextContentDemo,
    code: v2AvatarTextContentDemoCode,
  },
  'v2-avatar-placeholder-demo': {
    component: V2AvatarPlaceholderDemo,
    code: v2AvatarPlaceholderDemoCode,
  },
  'v2-textarea-simple-demo': {
    component: V2TextareaSimpleDemo,
    code: v2TextareaSimpleDemoCode,
  },
  'v2-textarea-with-label-and-hint-demo': {
    component: V2TextareaWithLabelAndHintDemo,
    code: v2TextareaWithLabelAndHintDemoCode,
  },
  'v2-textarea-has-error-demo': {
    component: V2TextareaHasErrorDemo,
    code: v2TextareaHasErrorDemoCode,
  },
  'v2-textarea-disabled-demo': {
    component: V2TextareaDisabledDemo,
    code: v2TextareaDisabledDemoCode,
  },
  'v2-textarea-character-counter-demo': {
    component: V2TextareaCharacterCounterDemo,
    code: v2TextareaCharacterCounterDemoCode,
  },
  'v2-digit-input-has-error-demo': {
    component: V2DigitInputHasErrorDemo,
    code: v2DigitInputHasErrorDemoCode,
  },
  'v2-digit-input-disabled-demo': {
    component: V2DigitInputDisabledDemo,
    code: v2DigitInputDisabledDemoCode,
  },
  'v2-digit-input-separator-demo': {
    component: V2DigitInputSeparatorDemo,
    code: v2DigitInputSeparatorDemoCode,
  },
  'v2-input-size-demo': {
    component: V2InputSizeDemo,
    code: v2InputSizeDemoCode,
  },
  'v2-input-with-label-and-hint-demo': {
    component: V2InputWithLabelAndHintDemo,
    code: v2InputWithLabelAndHintDemoCode,
  },
  'v2-input-has-error-demo': {
    component: V2InputHasErrorDemo,
    code: v2InputHasErrorDemoCode,
  },
  'v2-input-disabled-demo': {
    component: V2InputDisabledDemo,
    code: v2InputDisabledDemoCode,
  },
  'v2-input-with-button-demo': {
    component: V2InputWithButtonDemo,
    code: v2InputWithButtonDemoCode,
  },
  'v2-slider-range-demo': {
    component: V2SliderRangeDemo,
    code: v2SliderRangeDemoCode,
  },
  'v2-slider-with-value-demo': {
    component: V2SliderWithValueDemo,
    code: v2SliderWithValueDemoCode,
  },
  'v2-slider-disabled-demo': {
    component: V2SliderDisabledDemo,
    code: v2SliderDisabledDemoCode,
  },
  'v2-accordion-arrow-position-demo': {
    component: V2AccordionArrowPositionDemo,
    code: v2AccordionArrowPositionDemoCode,
  },
  'v2-accordion-multiple-demo': {
    component: V2AccordionMultipleDemo,
    code: v2AccordionMultipleDemoCode,
  },
  'v2-popover-position-demo': {
    component: V2PopoverPositionDemo,
    code: v2PopoverPositionDemoCode,
  },
  'v2-dialog-with-header-demo': {
    component: V2DialogWithHeaderDemo,
    code: v2DialogWithHeaderDemoCode,
  },
  'v2-dialog-keyboard-shortcut-demo': {
    component: V2DialogKeyboardShortcutDemo,
    code: v2DialogKeyboardShortcutDemoCode,
  },
  'v2-dropdown-icons-and-shortcuts-demo': {
    component: V2DropdownIconsAndShortcutsDemo,
    code: v2DropdownIconsAndShortcutsDemoCode,
  },
  'v2-dropdown-from-data-demo': {
    component: V2DropdownFromDataDemo,
    code: v2DropdownFromDataDemoCode,
  },
  'v2-select-from-data-demo': {
    component: V2SelectFromDataDemo,
    code: v2SelectFromDataDemoCode,
  },
  'v2-select-disabled-demo': {
    component: V2SelectDisabledDemo,
    code: v2SelectDisabledDemoCode,
  },
  'v2-tabs-text-only-demo': {
    component: V2TabsTextOnlyDemo,
    code: v2TabsTextOnlyDemoCode,
  },
  'v2-tabs-disabled-demo': {
    component: V2TabsDisabledDemo,
    code: v2TabsDisabledDemoCode,
  },
  'v2-date-picker-range-demo': {
    component: V2DatePickerRangeDemo,
    code: v2DatePickerRangeDemoCode,
  },
  'v2-date-picker-disabled-demo': {
    component: V2DatePickerDisabledDemo,
    code: v2DatePickerDisabledDemoCode,
  },
  'v2-segmented-control-text-only-demo': {
    component: V2SegmentedControlTextOnlyDemo,
    code: v2SegmentedControlTextOnlyDemoCode,
  },
  'v2-segmented-control-icon-only-demo': {
    component: V2SegmentedControlIconOnlyDemo,
    code: v2SegmentedControlIconOnlyDemoCode,
  },
  'v2-rating-read-only-demo': {
    component: V2RatingReadOnlyDemo,
    code: v2RatingReadOnlyDemoCode,
  },
  'v2-rating-half-steps-demo': {
    component: V2RatingHalfStepsDemo,
    code: v2RatingHalfStepsDemoCode,
  },
  'v2-alert-dialog-destructive-demo': {
    component: V2AlertDialogDestructiveDemo,
    code: v2AlertDialogDestructiveDemoCode,
  },
  'v2-alert-dialog-confirmation-demo': {
    component: V2AlertDialogConfirmationDemo,
    code: v2AlertDialogConfirmationDemoCode,
  },
  'v2-autocomplete-from-data-demo': {
    component: V2AutocompleteFromDataDemo,
    code: v2AutocompleteFromDataDemoCode,
  },
  'v2-autocomplete-disabled-demo': {
    component: V2AutocompleteDisabledDemo,
    code: v2AutocompleteDisabledDemoCode,
  },
  'v2-calendar-range-demo': {
    component: V2CalendarRangeDemo,
    code: v2CalendarRangeDemoCode,
  },
  'v2-calendar-multiple-demo': {
    component: V2CalendarMultipleDemo,
    code: v2CalendarMultipleDemoCode,
  },
  'v2-calendar-two-months-demo': {
    component: V2CalendarTwoMonthsDemo,
    code: v2CalendarTwoMonthsDemoCode,
  },
  'v2-calendar-unavailable-demo': {
    component: V2CalendarUnavailableDemo,
    code: v2CalendarUnavailableDemoCode,
  },
  'v2-carousel-basic-demo': {
    component: V2CarouselBasicDemo,
    code: v2CarouselBasicDemoCode,
  },
  'v2-collapsible-default-open-demo': {
    component: V2CollapsibleDefaultOpenDemo,
    code: v2CollapsibleDefaultOpenDemoCode,
  },
  'v2-collapsible-disabled-demo': {
    component: V2CollapsibleDisabledDemo,
    code: v2CollapsibleDisabledDemoCode,
  },
  'v2-combobox-multiple-demo': {
    component: V2ComboboxMultipleDemo,
    code: v2ComboboxMultipleDemoCode,
  },
  'v2-combobox-from-data-demo': {
    component: V2ComboboxFromDataDemo,
    code: v2ComboboxFromDataDemoCode,
  },
  'v2-date-input-date-and-time-demo': {
    component: V2DateInputDateAndTimeDemo,
    code: v2DateInputDateAndTimeDemoCode,
  },
  'v2-date-input-disabled-demo': {
    component: V2DateInputDisabledDemo,
    code: v2DateInputDisabledDemoCode,
  },
  'v2-hover-card-position-demo': {
    component: V2HoverCardPositionDemo,
    code: v2HoverCardPositionDemoCode,
  },
  'v2-listbox-multiple-demo': {
    component: V2ListboxMultipleDemo,
    code: v2ListboxMultipleDemoCode,
  },
  'v2-listbox-from-data-demo': {
    component: V2ListboxFromDataDemo,
    code: v2ListboxFromDataDemoCode,
  },
  'v2-listbox-disabled-demo': {
    component: V2ListboxDisabledDemo,
    code: v2ListboxDisabledDemoCode,
  },
  'v2-meter-color-demo': {
    component: V2MeterColorDemo,
    code: v2MeterColorDemoCode,
  },
  'v2-meter-custom-format-demo': {
    component: V2MeterCustomFormatDemo,
    code: v2MeterCustomFormatDemoCode,
  },
  'v2-number-input-currency-demo': {
    component: V2NumberInputCurrencyDemo,
    code: v2NumberInputCurrencyDemoCode,
  },
  'v2-number-input-scrub-area-demo': {
    component: V2NumberInputScrubAreaDemo,
    code: v2NumberInputScrubAreaDemoCode,
  },
  'v2-number-input-disabled-demo': {
    component: V2NumberInputDisabledDemo,
    code: v2NumberInputDisabledDemoCode,
  },
  'v2-password-input-has-error-demo': {
    component: V2PasswordInputHasErrorDemo,
    code: v2PasswordInputHasErrorDemoCode,
  },
  'v2-password-input-disabled-demo': {
    component: V2PasswordInputDisabledDemo,
    code: v2PasswordInputDisabledDemoCode,
  },
  'v2-time-input-24-hour-demo': {
    component: V2TimeInput24HourDemo,
    code: v2TimeInput24HourDemoCode,
  },
  'v2-time-input-seconds-demo': {
    component: V2TimeInputSecondsDemo,
    code: v2TimeInputSecondsDemoCode,
  },
  'v2-time-input-disabled-demo': {
    component: V2TimeInputDisabledDemo,
    code: v2TimeInputDisabledDemoCode,
  },
  'v2-timeline-titles-only-demo': {
    component: V2TimelineTitlesOnlyDemo,
    code: v2TimelineTitlesOnlyDemoCode,
  },
  'v2-toggle-icon-only-demo': {
    component: V2ToggleIconOnlyDemo,
    code: v2ToggleIconOnlyDemoCode,
  },
  'v2-toggle-single-demo': {
    component: V2ToggleSingleDemo,
    code: v2ToggleSingleDemoCode,
  },
  'v2-toggle-disabled-demo': {
    component: V2ToggleDisabledDemo,
    code: v2ToggleDisabledDemoCode,
  },
  'v2-tree-checkboxes-demo': {
    component: V2TreeCheckboxesDemo,
    code: v2TreeCheckboxesDemoCode,
  },
  'v2-tree-from-paths-demo': {
    component: V2TreeFromPathsDemo,
    code: v2TreeFromPathsDemoCode,
  },
  'v2-resizable-vertical-demo': {
    component: V2ResizableVerticalDemo,
    code: v2ResizableVerticalDemoCode,
  },
  'v2-resizable-collapsible-demo': {
    component: V2ResizableCollapsibleDemo,
    code: v2ResizableCollapsibleDemoCode,
  },
  'v2-scroll-area-horizontal-demo': {
    component: V2ScrollAreaHorizontalDemo,
    code: v2ScrollAreaHorizontalDemoCode,
  },
  'v2-field-has-error-demo': {
    component: V2FieldHasErrorDemo,
    code: v2FieldHasErrorDemoCode,
  },
  'v2-field-disabled-demo': {
    component: V2FieldDisabledDemo,
    code: v2FieldDisabledDemoCode,
  },
  'v2-label-required-demo': {
    component: V2LabelRequiredDemo,
    code: v2LabelRequiredDemoCode,
  },
  'v2-label-optional-demo': {
    component: V2LabelOptionalDemo,
    code: v2LabelOptionalDemoCode,
  },
  'v2-label-disabled-demo': {
    component: V2LabelDisabledDemo,
    code: v2LabelDisabledDemoCode,
  },
  'v2-menubar-from-data-demo': {
    component: V2MenubarFromDataDemo,
    code: v2MenubarFromDataDemoCode,
  },
  'v2-command-inline-demo': {
    component: V2CommandInlineDemo,
    code: v2CommandInlineDemoCode,
  },
  'v2-file-input-single-demo': {
    component: V2FileInputSingleDemo,
    code: v2FileInputSingleDemoCode,
  },
  'v2-file-input-disabled-demo': {
    component: V2FileInputDisabledDemo,
    code: v2FileInputDisabledDemoCode,
  },
  'v2-drawer-start-side-demo': {
    component: V2DrawerStartSideDemo,
    code: v2DrawerStartSideDemoCode,
  },
  'v2-color-picker-with-popover-demo': {
    component: V2ColorPickerWithPopoverDemo,
    code: v2ColorPickerWithPopoverDemoCode,
  },
  'v2-color-picker-channel-inputs-demo': {
    component: V2ColorPickerChannelInputsDemo,
    code: v2ColorPickerChannelInputsDemoCode,
  },
  'tab-menu-horizontal-overflowing': {
    component: TabMenuHorizontalOverflowing,
    code: tabMenuHorizontalOverflowingCode,
  },
  'tab-menu-vertical-demo': {
    component: TabMenuVerticalDemo,
    code: tabMenuVerticalDemoCode,
  },
  'tab-menu-vertical-with-heading': {
    component: TabMenuVerticalWithHeading,
    code: tabMenuVerticalWithHeadingCode,
  },
  'tab-menu-vertical-styled-container': {
    component: TabMenuVerticalStyledContainer,
    code: tabMenuVerticalStyledContainerCode,
  },
  'dot-stepper-demo': {
    component: DotStepperDemo,
    code: dotStepperDemoCode,
  },
  'dot-stepper-size': {
    component: DotStepperSize,
    code: dotStepperSizeCode,
  },
  'dot-stepper-with-radix-tabs': {
    component: DotStepperWithRadixTabs,
    code: dotStepperWithRadixTabsCode,
  },
  'horizontal-stepper-demo': {
    component: HorizontalStepperDemo,
    code: horizontalStepperDemoCode,
  },
  'horizontal-stepper-with-radix-tabs': {
    component: HorizontalStepperWithRadixTabs,
    code: horizontalStepperWithRadixTabsCode,
  },
  'pagination-demo': {
    component: PaginationDemo,
    code: paginationDemoCode,
  },
  'pagination-rounded': {
    component: PaginationRounded,
    code: paginationRoundedCode,
  },
  'pagination-group': {
    component: PaginationGroup,
    code: paginationGroupCode,
  },
  'pagination-as-link': {
    component: PaginationAsLink,
    code: paginationAsLinkCode,
  },
  'vertical-stepper-demo': {
    component: VerticalStepperDemo,
    code: verticalStepperDemoCode,
  },
  'vertical-stepper-with-radix-tabs': {
    component: VerticalStepperWithRadixTabs,
    code: verticalStepperWithRadixTabsCode,
  },
  'command-menu-demo': {
    component: CommandMenuDemo,
    code: commandMenuDemoCode,
  },
  'drawer-demo': {
    component: DrawerDemo,
    code: drawerDemoCode,
  },
  'drawer-basic': {
    component: DrawerBasic,
    code: drawerBasicCode,
  },
  'dropdown-demo': {
    component: DropdownDemo,
    code: dropdownDemoCode,
  },
  'dropdown-sub-menu': {
    component: DropdownSubMenu,
    code: dropdownSubMenuCode,
  },
  'modal-demo': {
    component: ModalDemo,
    code: modalDemoCode,
  },
  'modal-with-header': {
    component: ModalWithHeader,
    code: modalWithHeaderCode,
  },
  'popover-demo': {
    component: PopoverDemo,
    code: popoverDemoCode,
  },
  'popover-position': {
    component: PopoverPosition,
    code: popoverPositionCode,
  },
};
