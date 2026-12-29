
import React, { useEffect, useRef, useState } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  ScrollView,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";

import AppButton from "./AppButton";
import { termsModalStyles as styles } from "../../styles/termsModalStyles";

type TermsModalProps = {
  visible: boolean;
  onClose: () => void;
  onAgree: () => void;
};

export default function TermsModal({
  visible,
  onClose,
  onAgree,
}: TermsModalProps) {
  const [reachedBottom, setReachedBottom] = useState(false);

  const scrollPosition = useRef(0);
  const contentHeight = useRef(0);
  const viewportHeight = useRef(0);

  // Reset scroll tracking whenever the modal opens.
  useEffect(() => {
    if (visible) {
      setReachedBottom(false);
      scrollPosition.current = 0;
      contentHeight.current = 0;
      viewportHeight.current = 0;
    }
  }, [visible]);

  const checkIfReachedBottom = (
    offset: number,
    viewport: number,
    content: number
  ) => {
    const isScrollable = content > viewport + 2;

    // If all policy content fits on screen, it is already visible.
    const hasReachedEnd = isScrollable
      ? offset + viewport >= content - 20
      : true;

    setReachedBottom(hasReachedEnd);
  };

  const handleScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const { contentOffset, layoutMeasurement, contentSize } =
      event.nativeEvent;

    scrollPosition.current = contentOffset.y;
    viewportHeight.current = layoutMeasurement.height;
    contentHeight.current = contentSize.height;

    checkIfReachedBottom(
      scrollPosition.current,
      viewportHeight.current,
      contentHeight.current
    );
  };

  const handleContentSizeChange = (
    _width: number,
    height: number
  ) => {
    contentHeight.current = height;

    checkIfReachedBottom(
      scrollPosition.current,
      viewportHeight.current,
      contentHeight.current
    );
  };

  const handleLayout = (event: any) => {
    viewportHeight.current = event.nativeEvent.layout.height;

    checkIfReachedBottom(
      scrollPosition.current,
      viewportHeight.current,
      contentHeight.current
    );
  };

  const handleAgree = () => {
    if (!reachedBottom) return;

    onAgree();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Modal Header */}
          <View style={styles.header}>
            <View style={styles.headingContainer}>
              <Text style={styles.title}>
                Terms & Privacy Policy
              </Text>

              <Text style={styles.subtitle}>
                Please review the following before continuing.
              </Text>
            </View>

            <Pressable
              onPress={onClose}
              style={styles.closeButton}
              accessibilityRole="button"
              accessibilityLabel="Close terms and privacy policy"
              hitSlop={10}
            >
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>

          {/* Policy Content */}
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator
            onScroll={handleScroll}
            onLayout={handleLayout}
            onContentSizeChange={handleContentSizeChange}
            scrollEventThrottle={16}
          >
            <Text style={styles.lastUpdated}>
              Last updated: December 2026
            </Text>

            {/* Terms of Service */}
            <Text style={styles.sectionTitle}>
              1. Terms of Service
            </Text>

            <Text style={styles.paragraph}>
              Welcome to ParkD. ParkD is a platform designed to
              help users discover, book and manage parking spaces,
              as well as allow parking space owners to list their
              available spaces.
            </Text>

            <Text style={styles.paragraph}>
              By creating an account or using ParkD, you agree to
              follow these terms. If you do not agree with these
              terms, please do not use the platform.
            </Text>

            <Text style={styles.sectionTitle}>
              2. User Accounts
            </Text>

            <Text style={styles.paragraph}>
              You are responsible for providing accurate
              information when creating your account and keeping
              your login credentials secure. You are responsible
              for activity carried out through your account.
            </Text>

            <Text style={styles.paragraph}>
              You must not impersonate another person, provide
              misleading information or use the platform for
              unlawful activities.
            </Text>

            <Text style={styles.sectionTitle}>
              3. Parking Bookings
            </Text>

            <Text style={styles.paragraph}>
              Users are responsible for reviewing parking space
              details, availability, pricing, location and any
              applicable conditions before confirming a booking.
            </Text>

            <Text style={styles.paragraph}>
              A booking is subject to the availability and
              confirmation displayed through the platform.
              Users must follow the instructions and conditions
              associated with their booking.
            </Text>

            <Text style={styles.sectionTitle}>
              4. Parking Space Owners
            </Text>

            <Text style={styles.paragraph}>
              Users listing parking spaces must have the
              necessary permission or authority to make those
              spaces available. Listing information, including
              location, pricing, availability and facilities,
              must be accurate.
            </Text>

            <Text style={styles.paragraph}>
              Space owners are responsible for ensuring that
              their listed spaces can be used in accordance
              with the information provided.
            </Text>

            <Text style={styles.sectionTitle}>
              5. Payments and Cancellations
            </Text>

            <Text style={styles.paragraph}>
              Applicable booking charges, platform fees,
              cancellation conditions and refund rules will be
              displayed during the booking process. Users should
              review these details before making a payment.
            </Text>

            <Text style={styles.paragraph}>
              Any applicable refund will be handled according
              to the cancellation and refund policy presented
              at the time of booking.
            </Text>

            <Text style={styles.sectionTitle}>
              6. Acceptable Use
            </Text>

            <Text style={styles.paragraph}>
              You agree not to misuse ParkD, interfere with its
              operation, submit fraudulent listings, manipulate
              bookings or payments, or engage in activities
              that may harm other users or the platform.
            </Text>

            <Text style={styles.sectionTitle}>
              7. Limitation of Responsibility
            </Text>

            <Text style={styles.paragraph}>
              ParkD facilitates connections between parking
              space providers and users. The specific
              responsibilities of ParkD, space owners and
              customers will be governed by the applicable
              booking conditions and finalized platform terms.
            </Text>

            <Text style={styles.sectionTitle}>
              8. Changes to These Terms
            </Text>

            <Text style={styles.paragraph}>
              ParkD may update these terms as the platform and
              its services evolve. Users will be informed of
              material changes through appropriate
              communication channels.
            </Text>

            {/* Privacy Policy */}
            <Text style={styles.sectionTitle}>
              9. Privacy Policy
            </Text>

            <Text style={styles.paragraph}>
              ParkD may collect information that users provide,
              such as their name, email address, phone number
              and account details, to provide and operate the
              platform.
            </Text>

            <Text style={styles.sectionTitle}>
              10. Location Information
            </Text>

            <Text style={styles.paragraph}>
              With your permission, ParkD may access your
              device's location to help you discover nearby
              parking spaces, provide directions and improve
              location-based services.
            </Text>

            <Text style={styles.paragraph}>
              Location access can be managed through your
              device settings.
            </Text>

            <Text style={styles.sectionTitle}>
              11. How Information Is Used
            </Text>

            <Text style={styles.paragraph}>
              Information may be used to manage accounts,
              facilitate bookings, process payments, provide
              customer support, improve platform functionality
              and maintain security.
            </Text>

            <Text style={styles.sectionTitle}>
              12. Information Sharing
            </Text>

            <Text style={styles.paragraph}>
              Information may be shared with relevant service
              providers where necessary to operate ParkD,
              facilitate bookings, process payments or comply
              with applicable legal requirements.
            </Text>

            <Text style={styles.sectionTitle}>
              13. Data Security
            </Text>

            <Text style={styles.paragraph}>
              ParkD will implement appropriate measures to
              protect user information. However, no electronic
              storage or transmission method can be guaranteed
              to be completely secure.
            </Text>

            <Text style={styles.sectionTitle}>
              14. Your Privacy Choices
            </Text>

            <Text style={styles.paragraph}>
              Users may manage available permissions through
              their device settings and may contact ParkD to
              request assistance regarding their personal
              information, subject to applicable laws.
            </Text>

            <Text style={styles.sectionTitle}>
              15. Contact
            </Text>

            <Text style={styles.paragraph}>
              For questions about these terms or the handling
              of your information, please contact ParkD through
              its official support channel.
            </Text>

            <View style={styles.endNotice}>
              <Text style={styles.endNoticeText}>
                You have reached the end of the policy.
              </Text>
            </View>
          </ScrollView>

          {/* Footer and Agreement */}
          <View style={styles.footer}>
            <Text style={styles.footerHint}>
              {reachedBottom
                ? "You can now accept the terms and continue."
                : "Please scroll to the bottom to enable acceptance."}
            </Text>

            <AppButton
              title="I Agree"
              onPress={handleAgree}
              disabled={!reachedBottom}
            />

            <Pressable
              onPress={onClose}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>
                Cancel
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
