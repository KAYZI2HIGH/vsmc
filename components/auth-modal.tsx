'use client';
import React from 'react';
import {
	Modal,
	ModalBody,
	ModalContent,
	ModalHeader,
	ModalTitle,
} from '@/components/modal';
import Link from 'next/link';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { AtSignIcon, Github } from 'lucide-react';
import { signIn } from 'next-auth/react';

type AuthModalProps = Omit<React.ComponentProps<typeof Modal>, 'children'>;

export function AuthModal(props: AuthModalProps) {
	return (
    <Modal {...props}>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Sign In or Join Now!</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <Button
            type="button"
            variant="outline"
            className="animate-in fade-in w-full duration-300"
            onClick={() => signIn("github", { callbackUrl: "/", redirectTo: '/dashboard' })}
          >
            <Github className="w-10 h-10 me-2" />
            <span>Continue With Github</span>
          </Button>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background text-muted-foreground px-4 text-lg">
                OR
              </span>
            </div>
          </div>
          <p className="text-muted-foreground mb-2 text-start text-xs">
            Enter your email address to sign in or create an account
          </p>
          <div className="relative h-max">
            <Input
              placeholder="your.email@example.com"
              className="peer ps-9"
              type="email"
            />
            <div className="text-muted-foreground pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
              <AtSignIcon
                className="size-4"
                aria-hidden="true"
              />
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            className="animate-in fade-in mt-4 w-full duration-300"
          >
            <span>Continue With Email</span>
          </Button>
        </ModalBody>
        <div className="p-4">
          <p className="text-muted-foreground text-center text-xs">
            By clicking Continue, you agree to our{" "}
            <Link
              className="text-foreground hover:underline"
              href="/policy"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </ModalContent>
    </Modal>
  );
}
