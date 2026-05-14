import { Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Toolbar,
  ToolbarActions,
  ToolbarHeading,
} from '@/layouts/demo1/components/toolbar';
import { PageNavbar } from '@/pages/account';
import { useSettings } from '@/providers/settings-provider';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/common/container';
import { AccountPlansContent } from '.';

export function AccountPlansPage() {
  const { settings } = useSettings();
  const navigate = useNavigate();

  return (
    <Fragment>

      <Container>
        <AccountPlansContent />
      </Container>
    </Fragment>
  );
}